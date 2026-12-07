<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class CouponGenerate extends FormRequest
{
    /**
     * Get the validation rules that apply to the request.
     *
     * @return array
     */
    public function rules()
    {
        return [
            'generate_count' => 'nullable|integer|max:500',
            'name' => 'required',
            'type' => 'required|in:1,2',
            'value' => 'required|integer',
            'started_at' => 'required|integer',
            'ended_at' => 'required|integer',
            'limit_use' => 'nullable|integer',
            'limit_use_with_user' => 'nullable|integer',
            'limit_plan_ids' => 'nullable|array',
            'limit_period' => 'nullable|array',
            'code' => ''
        ];
    }

    public function messages()
    {
        return [
            'generate_count.integer' => 'Số lượng tạo phải là số nguyên',
            'generate_count.max' => 'Số lượng tạo tối đa là 500',
            'name.required' => 'Tên không được để trống',
            'type.required' => 'Loại không được để trống',
            'type.in' => 'Loại không hợp lệ',
            'value.required' => 'Số tiền hoặc tỷ lệ không được để trống',
            'value.integer' => 'Số tiền hoặc tỷ lệ không hợp lệ',
            'started_at.required' => 'Thời gian bắt đầu không được để trống',
            'started_at.integer' => 'Thời gian bắt đầu không hợp lệ',
            'ended_at.required' => 'Thời gian kết thúc không được để trống',
            'ended_at.integer' => 'Thời gian kết thúc không hợp lệ',
            'limit_use.integer' => 'Số lần sử dụng tối đa không hợp lệ',
            'limit_use_with_user.integer' => 'Giới hạn số lần sử dụng cho mỗi người dùng không hợp lệ',
            'limit_plan_ids.array' => 'Danh sách gói đăng ký không hợp lệ',
            'limit_period.array' => 'Danh sách chu kỳ không hợp lệ'
        ];
    }
}
