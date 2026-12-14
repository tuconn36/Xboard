<?php

namespace App\Http\Controllers\V1\User;

use App\Http\Controllers\Controller;
use App\Models\Payment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DepositController extends Controller
{
    public function methods()
    {
        return $this->success(Payment::where('payment', 'Sepay')->where('enable', 1)->get(['id', 'name']));
    }

    public function create(Request $request)
    {
        $data = $request->validate([
            'amount' => 'required|integer|min:1|max:21474836',
            'method' => 'required|integer',
        ]);
        $payment = Payment::where('id', $data['method'])->where('payment', 'Sepay')->where('enable', 1)->first();
        $config = $payment?->config;
        $bank = trim((string) ($config['bank_code'] ?? ''));
        $account = trim((string) ($config['account_number'] ?? ''));
        $name = trim((string) ($config['account_name'] ?? ''));
        if (!$payment || $bank === '' || $account === '' || $name === '') {
            return $this->fail([422, 'Phương thức nạp tiền chưa được cấu hình']);
        }
        $pending = DB::table('sepay_deposits')
            ->where('user_id', $request->user()->id)
            ->where('status', 0)
            ->where('created_at', '>', time() - 3600)
            ->count();
        if ($pending >= 5) {
            return $this->fail([429, 'Bạn tạo quá nhiều yêu cầu nạp tiền, vui lòng thử lại sau']);
        }
        $code = 'NAP' . strtoupper(bin2hex(random_bytes(8)));
        DB::table('sepay_deposits')->insert([
            'user_id' => $request->user()->id,
            'payment_id' => $payment->id,
            'payment_code' => $code,
            'amount' => (int) $data['amount'],
            'bank' => $bank,
            'account' => $account,
            'account_name' => $name,
            'status' => 0,
            'created_at' => time(),
        ]);
        return $this->success($this->getDeposit($request->user()->id, $code));
    }

    public function fetch(Request $request)
    {
        $rows = DB::table('sepay_deposits')->where('user_id', $request->user()->id)->orderByDesc('id')->get();
        return $this->success($rows->map(fn ($row) => $this->format($row)));
    }

    public function detail(Request $request)
    {
        $data = $request->validate(['code' => 'required|string|max:32']);
        $deposit = $this->getDeposit($request->user()->id, $data['code']);
        return $deposit ? $this->success($deposit) : $this->fail([404, 'Không tìm thấy yêu cầu nạp tiền']);
    }

    private function getDeposit(int $userId, string $code): ?array
    {
        $row = DB::table('sepay_deposits')->where('user_id', $userId)->where('payment_code', $code)->first();
        return $row ? $this->format($row) : null;
    }

    private function format(object $row): array
    {
        return [
            'payment_code' => $row->payment_code,
            'amount' => (int) $row->amount,
            'status' => (int) $row->status,
            'created_at' => (int) $row->created_at,
            'bank' => ['bank' => $row->bank, 'account' => $row->account, 'name' => $row->account_name],
        ];
    }
}
