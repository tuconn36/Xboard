<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class UserFetch extends FormRequest
{
    /**
     * Get the validation rules that apply to the request.
     *
     * @return array
     */
    public function rules()
    {
        return [
            'filter.*.key' => 'required|in:id,email,transfer_enable,d,expired_at,uuid,token,invite_by_email,invite_user_id,plan_id,banned,remarks,is_admin',
            'filter.*.condition' => 'required|in:>,<,=,>=,<=,模糊,!=',
            'filter.*.value' => 'required'
        ];
    }

    public function messages()
    {
        return [
            'filter.*.key.required' => 'Trường lọc không được để trống',
            'filter.*.key.in' => 'Trường lọc không hợp lệ',
            'filter.*.condition.required' => 'Điều kiện lọc không được để trống',
            'filter.*.condition.in' => 'Điều kiện lọc không hợp lệ',
            'filter.*.value.required' => 'Giá trị lọc không được để trống'
        ];
    }
}
