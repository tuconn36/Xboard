<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Support\Facades\DB;
use Throwable;

class SepayDepositService
{
    /**
     * Xác nhận giao dịch SePay và cộng tiền cho người dùng.
     *
     * @return bool
     */
    public function record(
        string $code,
        int $paymentId,
        string $account,
        int $amount,
        string $transactionId,
        float $divisor = 100
    ): bool {
        $code = trim($code);
        $account = preg_replace('/\s+/', '', trim($account));
        $transactionId = trim($transactionId);

        // Kiểm tra dữ liệu đầu vào.
        if (
            $code === '' ||
            $paymentId <= 0 ||
            $amount <= 0 ||
            $divisor <= 0 ||
            $transactionId === '' ||
            strlen($transactionId) > 100
        ) {
            return false;
        }

        try {
            return DB::transaction(function () use (
                $code,
                $paymentId,
                $account,
                $amount,
                $transactionId,
                $divisor
            ) {
                // Khóa đơn nạp tiền để tránh xử lý đồng thời.
                $deposit = DB::table('sepay_deposits')
                    ->where('payment_code', $code)
                    ->lockForUpdate()
                    ->first();

                if (!$deposit) {
                    return false;
                }

                // Đối chiếu thông tin thanh toán.
                $depositAccount = preg_replace(
                    '/\s+/',
                    '',
                    trim((string) $deposit->account)
                );

                if (
                    (int) $deposit->payment_id !== $paymentId ||
                    (int) $deposit->amount !== $amount ||
                    !hash_equals($depositAccount, $account)
                ) {
                    return false;
                }

                // Giao dịch đã hoàn tất: chỉ chấp nhận đúng giao dịch cũ.
                if ((int) $deposit->status === 3) {
                    return hash_equals(
                        (string) $deposit->transaction_id,
                        $transactionId
                    );
                }

                // Chỉ xử lý đơn đang chờ thanh toán.
                if ((int) $deposit->status !== 0) {
                    return false;
                }

                // Không cho phép một mã giao dịch được sử dụng hai lần.
                $callbackNo = 'SEPAY-' . $transactionId;

                $transactionExists = DB::table('v2_order')
                    ->where('callback_no', $callbackNo)
                    ->exists();

                if ($transactionExists) {
                    return false;
                }

                // Khóa tài khoản người dùng.
                $user = User::where('id', $deposit->user_id)
                    ->lockForUpdate()
                    ->first();

                if (!$user) {
                    return false;
                }

                // Quy đổi số tiền theo đơn vị số dư XBoard.
                $credit = (int) round($amount / $divisor);

                if (
                    $credit <= 0 ||
                    (int) $user->balance > 2147483647 - $credit
                ) {
                    return false;
                }

                // Cộng tiền.
                $user->balance = (int) $user->balance + $credit;
                $user->saveOrFail();

                // Đánh dấu đơn đã thanh toán.
                DB::table('sepay_deposits')
                    ->where('id', $deposit->id)
                    ->where('status', 0)
                    ->update([
                        'status' => 3,
                        'transaction_id' => $transactionId,
                        'paid_at' => time(),
                    ]);

                return true;
            }, 3);
        } catch (Throwable $e) {
            report($e);

            return false;
        }
    }
}
