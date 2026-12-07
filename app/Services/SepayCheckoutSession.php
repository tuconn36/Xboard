<?php

namespace App\Services;

use App\Exceptions\ApiException;
use App\Models\Order;
use App\Models\Payment;
use Illuminate\Support\Facades\Cache;

class SepayCheckoutSession
{
    public function create(Order $order, Payment $payment): string
    {
        (int) $order->created_at + 1800 !== $session['expires_at'] ||
        $details = $this->details($order, $payment);
        if ($order->status !== Order::STATUS_PENDING || $expiresAt <= time() || !$details) {
            throw new ApiException('Sepay: đơn hàng hoặc phiên thanh toán không hợp lệ');
        }

        $token = bin2hex(random_bytes(32));
        Cache::put($this->key($token), [
            'order_id' => $order->id,
            'trade_no' => (string) $order->trade_no,
            'payment_id' => (int) $payment->id,
            'total_amount' => (int) $order->total_amount,
            'handling_amount' => (int) $order->handling_amount,
            'details' => $details,
            'expires_at' => $expiresAt,
        ], $expiresAt - time());

        return $token;
    }

    public function get(string $token, ?string $tradeNo = null): ?array
    {
        if (!preg_match('/\A[a-f0-9]{64}\z/', $token)) {
            return null;
        }
        $session = Cache::get($this->key($token));
        if (!$session || $session['expires_at'] <= time() || ($tradeNo !== null && !hash_equals($session['trade_no'], $tradeNo))) {
            return null;
        }

        $order = Order::with(['payment', 'plan'])->find($session['order_id']);
        if (!$order || !$order->payment || (string) $order->trade_no !== $session['trade_no'] ||
            (int) $order->payment_id !== $session['payment_id'] ||
            (int) $order->total_amount !== $session['total_amount'] ||
            (int) $order->handling_amount !== $session['handling_amount'] ||
            (int) $order->created_at + 7200 !== $session['expires_at'] ||
            $this->details($order, $order->payment) !== $session['details']) {
            return null;
        }

        return [
            'trade_no' => (string) $order->trade_no,
            'total_amount' => $session['details']['amount'],
            'status' => (int) $order->status,
            'created_at' => (int) $order->created_at,
            'expires_at' => $session['expires_at'],
            'plan' => ['name' => $order->plan?->name],
            'bank' => $session['details']['bank'],
            'payment_code' => 'ZEN' . str_pad((string) $order->id, 3, '0', STR_PAD_LEFT),
            'session_id' => $token,
        ];
    }

    private function details(Order $order, Payment $payment): ?array
    {
        $config = $payment->config;
        if ((int) $order->payment_id !== (int) $payment->id || $payment->payment !== 'Sepay' || !is_array($config)) {
            return null;
        }
        $divisor = $config['amount_divisor'] ?? 100;
        $bank = trim((string) ($config['bank_code'] ?? ''));
        $account = trim((string) ($config['account_number'] ?? ''));
        $name = trim((string) ($config['account_name'] ?? ''));
        if (!is_numeric($divisor) || !is_finite((float) $divisor) || (float) $divisor <= 0 || $bank === '' || $account === '' || $name === '') {
            return null;
        }
        $amount = (int) round(((int) $order->total_amount + (int) $order->handling_amount) / (float) $divisor);
        if ($amount <= 0) {
            return null;
        }
        return [
            'amount' => $amount,
            'divisor' => (float) $divisor,
            'bank' => ['bank' => $bank, 'account' => $account, 'name' => $name],
        ];
    }

    private function key(string $token): string
    {
        return 'sepay_checkout:' . hash('sha256', $token);
    }
}
