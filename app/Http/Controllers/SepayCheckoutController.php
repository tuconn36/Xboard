<?php

namespace App\Http\Controllers;

use App\Services\SepayCheckoutSession;
use Illuminate\Http\Request;

class SepayCheckoutController extends Controller
{
    public function session(Request $request, SepayCheckoutSession $sessions)
    {
        $data = $request->validate([
            'trade_no' => 'required|string|max:255',
            'session' => 'required|string|size:64',
        ]);

        return $this->response($sessions->get($data['session'], $data['trade_no']));
    }

    public function status(Request $request, SepayCheckoutSession $sessions)
    {
        $data = $sessions->get((string) $request->bearerToken());

        return $this->response($data ? ['status' => $data['status']] : null);
    }

    private function response(?array $data)
    {
        return response()->json($data ? ['data' => $data] : ['message' => 'Phiên thanh toán không hợp lệ hoặc đã hết hạn'], $data ? 200 : 401)
            ->header('Cache-Control', 'no-store, private');
    }
}
