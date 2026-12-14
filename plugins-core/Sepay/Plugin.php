<?php

namespace Plugin\Sepay;

use App\Exceptions\ApiException;
use App\Contracts\PaymentInterface;
use App\Models\Order;
use App\Services\Plugin\AbstractPlugin;

class Plugin extends AbstractPlugin implements PaymentInterface
{
    public function boot(): void
    {
        $this->filter('available_payment_methods', function (array $methods) {
            if ($this->getConfig('enabled', true)) {
                $methods['Sepay'] = [
                    'name' => $this->getConfig('display_name', 'Sepay - VietQR'),
                    'icon' => $this->getConfig('icon', '🏦'),
                    'plugin_code' => $this->getPluginCode(),
                    'type' => 'plugin',
                ];
            }

            return $methods;
        });
    }

    public function form(): array
    {
        return [
            'bank_code' => [
                'label' => 'Mã ngân hàng VietQR',
                'type' => 'string',
                'required' => true,
            ],
            'account_number' => [
                'label' => 'Số tài khoản nhận tiền',
                'type' => 'string',
                'required' => true,
            ],
            'account_name' => [
                'label' => 'Tên chủ tài khoản',
                'type' => 'string',
                'required' => true,
            ],
            'webhook_secret' => [
                'label' => 'SePay HMAC-SHA256 Secret',
                'type' => 'string',
                'required' => true,
            ],
            'amount_divisor' => [
                'label' => 'Hệ số quy đổi tiền',
                'type' => 'string',
                'default' => '100',
                'required' => true,
            ],
            'display_name' => [
                'label' => 'Tên hiển thị',
                'type' => 'string',
                'default' => 'Sepay - VietQR',
            ],
            'icon' => [
                'label' => 'Biểu tượng',
                'type' => 'string',
                'default' => '🏦',
            ],
        ];
    }


    public function pay($order): array
    {
        $payment = \App\Models\Payment::find((int) $this->getConfig('id', 0));
        $model = Order::find((int) ($order['order_id'] ?? 0));
        if (!$payment || !$model || (string) $model->trade_no !== (string) ($order['trade_no'] ?? '') ||
            (int) $model->user_id !== (int) ($order['user_id'] ?? 0) ||
            (int) $model->total_amount + (int) $model->handling_amount !== (int) ($order['total_amount'] ?? 0)) {
            throw new ApiException('Sepay: đơn hàng không hợp lệ');
        }

        $session = app(\App\Services\SepayCheckoutSession::class)->create($model, $payment);

        return [
            'type' => 1,
            'data' => 'https://zentunel.id.vn/payment.html#' . http_build_query([
                'trade_no' => $model->trade_no,
                'session' => $session,
            ]),
        ];
    }

    /**
     * Xác minh webhook SePay.
     */
    public function notify($params): array|bool
    {
        if (!is_array($params)) {
            return false;
        }

        $secret = trim((string) $this->getConfig('webhook_secret'));

        if ($secret === '') {
            throw new ApiException('Sepay: chưa cấu hình HMAC secret', 500);
        }

        $request = request();
        $rawBody = $request->getContent();

        $signature = (string) $request->header(
            'X-SePay-Signature',
            ''
        );

        $timestamp = (string) $request->header(
            'X-SePay-Timestamp',
            ''
        );

        if (
            $rawBody === '' ||
            $signature === '' ||
            !ctype_digit($timestamp)
        ) {
            return false;
        }

        // Chặn webhook cũ quá 5 phút.
        if (abs(time() - (int) $timestamp) > 300) {
            return false;
        }

        // Xác minh HMAC-SHA256 theo tài liệu SePay.
        $expectedSignature = 'sha256=' . hash_hmac(
            'sha256',
            $timestamp . '.' . $rawBody,
            $secret
        );

        if (!hash_equals($expectedSignature, $signature)) {
            return false;
        }

        $payload = json_decode($rawBody, true);

        if (!is_array($payload)) {
            return false;
        }

        // Chỉ nhận giao dịch tiền vào.
        if (
            strtolower((string) ($payload['transferType'] ?? ''))
            !== 'in'
        ) {
            return false;
        }

        $transactionId = trim(
            (string) ($payload['id'] ?? '')
        );

        $accountNumber = preg_replace(
            '/\s+/',
            '',
            (string) ($payload['accountNumber'] ?? '')
        );

        $expectedAccount = preg_replace(
            '/\s+/',
            '',
            (string) $this->getConfig('account_number')
        );

        $amount = (int) ($payload['transferAmount'] ?? 0);

        if (
            $transactionId === '' ||
            $accountNumber === '' ||
            $expectedAccount === '' ||
            !hash_equals($expectedAccount, $accountNumber) ||
            $amount <= 0
        ) {
            return false;
        }

        // Đọc nội dung chuyển khoản.
        $content = trim(
            (string) ($payload['content'] ?? '')
        );

        if ($content === '') {
            return false;
        }

        // Nội dung chuyển khoản phải chứa SEVQR rồi tới mã thanh toán.
        if (!preg_match('/SEVQR\s*(.+)\z/is', $content, $prefixMatch)) {
            return false;
        }

        // Lấy mã đơn hàng hoặc mã nạp tiền phía sau SEVQR.
        $paymentContent = trim($prefixMatch[1]);

        // Mỗi giao dịch chỉ được chứa một mã thanh toán hợp lệ.
        preg_match_all(
            '/(?<![A-Z0-9])(NAP[A-F0-9]{16}(?![A-F0-9])|ZEN[0-9]{1,10}(?![0-9]))/i',
            $paymentContent,
            $codes
        );

        if (count($codes[1]) !== 1) {
            return false;
        }

        $code = strtoupper($codes[1][0]);

        if (str_starts_with($code, 'NAP')) {
            $rawAmount = $payload['transferAmount'] ?? null;
            if (filter_var($rawAmount, FILTER_VALIDATE_INT) === false || (int) $rawAmount <= 0) {
                return false;
            }
            $success = app(\App\Services\SepayDepositService::class)->record(
                $code, (int) $this->getConfig('id', 0), $accountNumber, (int) $rawAmount, $transactionId,
                (float) $this->getConfig('amount_divisor', 100)
            );
            return $success ? [
                'deposit_processed' => true,
                'custom_result' => response()->json(['success' => true]),
            ] : false;
        }

        $orderId = (int) substr($code, 3);

        if ($orderId <= 0) {
            return false;
        }

        // Tìm đơn bằng ID thật.
        $order = Order::query()
            ->where('id', $orderId)
            ->first();

        if (!$order) {
            \Log::warning('Sepay: nhận tiền nhưng không có đơn', ['code' => $code, 'tx' => $transactionId, 'amount' => $amount]);
            return false;
        }

        // Đảm bảo đơn được thanh toán bằng phương thức Sepay này.
        $paymentId = (int) $this->getConfig('id', 0);

        if (
            $paymentId > 0 &&
            (int) $order->payment_id !== $paymentId
        ) {
            return false;
        }

        $callbackNo = 'SEPAY-' . $transactionId;

        // Nếu SePay gửi lại cùng giao dịch đã xử lý,
        // trả thành công để không bị retry vô hạn.
        if ((int) $order->status !== Order::STATUS_PENDING) {
            if ((string) $order->callback_no !== $callbackNo) {
                // Tiền đã vào ngân hàng nhưng đơn không còn chờ (đã hủy/đã trả bằng giao dịch khác): cần đối soát tay.
                \Log::warning('Sepay: thanh toán muộn/trùng cần đối soát', [
                    'trade_no' => $order->trade_no, 'order_status' => (int) $order->status,
                    'tx' => $transactionId, 'amount' => $amount,
                ]);
                return false;
            }

            return [
                'trade_no' => (string) $order->trade_no,
                'callback_no' => $callbackNo,
                'custom_result' => response()->json([
                    'success' => true,
                ]),
            ];
        }

        $divisor = (float) $this->getConfig(
            'amount_divisor',
            100
        );

        if ($divisor <= 0) {
            return false;
        }

        // Cộng phí thanh toán nếu đơn có handling_amount.
        $internalAmount =
            (int) $order->total_amount +
            (int) ($order->handling_amount ?? 0);

        $expectedAmount = (int) round(
            $internalAmount / $divisor
        );

        // Số tiền phải khớp chính xác.
        if (
            $expectedAmount <= 0 ||
            $amount !== $expectedAmount
        ) {
            \Log::warning('Sepay: sai số tiền, cần đối soát', [
                'trade_no' => $order->trade_no, 'expected' => $expectedAmount, 'received' => $amount, 'tx' => $transactionId,
            ]);
            return false;
        }

        // Trả về cho PaymentController của Xboard.
        // Xboard tự gọi OrderService::paid().
        return [
            'trade_no' => (string) $order->trade_no,
            'callback_no' => $callbackNo,
            'custom_result' => response()->json([
                'success' => true,
            ]),
        ];
    }
}
