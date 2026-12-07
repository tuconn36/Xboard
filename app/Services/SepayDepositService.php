<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Support\Facades\DB;

class SepayDepositService
{
    public function record(string $code, int $paymentId, string $account, int $amount, string $transactionId): bool
    {
        if ($paymentId <= 0 || $transactionId === '' || strlen($transactionId) > 100) {
            return false;
        }

        return DB::transaction(function () use ($code, $paymentId, $account, $amount, $transactionId) {
            $deposit = DB::table('sepay_deposits')->where('payment_code', $code)->lockForUpdate()->first();
            if (!$deposit || (int) $deposit->payment_id !== $paymentId || (int) $deposit->amount !== $amount ||
                preg_replace('/\s+/', '', $deposit->account) !== $account) {
                return false;
            }
            if ((int) $deposit->status === 3) {
                return hash_equals((string) $deposit->transaction_id, $transactionId);
            }
            if ((int) $deposit->status !== 0 || DB::table('v2_order')->where('callback_no', 'SEPAY-' . $transactionId)->exists()) {
                return false;
            }
            $user = User::lockForUpdate()->find($deposit->user_id);
            $credit = $amount * 100;
            if (!$user || $credit <= 0 || (int) $user->balance > 2147483647 - $credit) {
                return false;
            }
            $user->balance = (int) $user->balance + $credit;
            $user->saveOrFail();
            DB::table('sepay_deposits')->where('id', $deposit->id)->update([
                'status' => 3,
                'transaction_id' => $transactionId,
                'paid_at' => time(),
            ]);
            return true;
        });
    }
}
