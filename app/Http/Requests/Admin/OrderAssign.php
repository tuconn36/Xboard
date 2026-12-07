<?php

namespace App\Http\Requests\Admin;

use App\Http\Requests\Concerns\NormalizesEmail;
use Illuminate\Foundation\Http\FormRequest;

class OrderAssign extends FormRequest
{
    use NormalizesEmail;
    /**
     * Get the validation rules that apply to the request.
     *
     * @return array
     */
    public function rules()
    {
        return [
            'plan_id' => 'required',
            'email' => 'required|email:strict|max:64',
            'total_amount' => 'required',
            'period' => 'required|in:month_price,quarter_price,half_year_price,year_price,two_year_price,three_year_price,onetime_price,reset_price'
        ];
    }

    public function messages()
    {
        return [
            'plan_id.required' => 'Gói đăng ký không được để trống',
            'email.required' => 'Email không được để trống',
            'total_amount.required' => 'Số tiền thanh toán không được để trống',
            'period.required' => 'Chu kỳ đăng ký không được để trống',
            'period.in' => 'Chu kỳ đăng ký không hợp lệ'
        ];
    }
}
