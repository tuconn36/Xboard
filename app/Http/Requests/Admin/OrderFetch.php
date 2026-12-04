<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class OrderFetch extends FormRequest
{
    /**
     * Get the validation rules that apply to the request.
     *
     * @return array
     */
    public function rules()
    {
        return [
            'filter.*.key' => 'required|in:email,trade_no,status,commission_status,user_id,invite_user_id,callback_no,commission_balance',
            'filter.*.condition' => 'required|in:>,<,=,>=,<=,模糊,!=',
            'filter.*.value' => ''
        ];
    }

    public function messages()
    {
        return [
            'filter.*.key.required' => 'Trường lọc không được để trống',
            'filter.*.key.in' => 'Trường lọc không hợp lệ',
            'filter.*.condition.required' => 'Điều kiện lọc không được để trống',
            'filter.*.condition.in' => 'Điều kiện lọc không hợp lệ',
        ];
    }
}
