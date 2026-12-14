<?php

namespace App\Http\Requests\Admin;

use App\Services\Plugin\HookManager;
use App\Http\Requests\Concerns\NormalizesEmail;
use Illuminate\Foundation\Http\FormRequest;

class UserUpdate extends FormRequest
{
    use NormalizesEmail;
    /**
     * Get the validation rules that apply to the request.
     *
     * @return array
     */
    public function rules()
    {
        $rules = [
            'id' => 'required|integer',
            'email' => 'email:strict|max:64',
            'password' => 'nullable|min:8',
            'transfer_enable' => 'numeric',
            'expired_at' => 'nullable|integer',
            'banned' => 'bool',
            'plan_id' => 'nullable|integer',
            'commission_rate' => 'nullable|integer|min:0|max:100',
            'discount' => 'nullable|integer|min:0|max:100',
            'is_admin' => 'boolean',
            'is_staff' => 'boolean',
            'u' => 'integer',
            'd' => 'integer',
            'balance' => 'numeric',
            'commission_type' => 'integer',
            'commission_balance' => 'numeric',
            'remarks' => 'nullable',
            'speed_limit' => 'nullable|integer',
            'device_limit' => 'nullable|integer'
        ];

        return HookManager::filter('admin.user.update.rules', $rules, $this);
    }

    public function messages()
    {
        $messages = [
            'email.required' => 'Email không được để trống',
            'email.email' => 'Địa chỉ email không hợp lệ',
            'transfer_enable.numeric' => 'Dung lượng không hợp lệ',
            'expired_at.integer' => 'Thời gian hết hạn không hợp lệ',
            'banned.in' => 'Trạng thái khóa tài khoản không hợp lệ',
            'is_admin.required' => 'Trạng thái quản trị viên không được để trống',
            'is_admin.in' => 'Trạng thái quản trị viên không hợp lệ',
            'is_staff.required' => 'Trạng thái nhân viên không được để trống',
            'is_staff.in' => 'Trạng thái nhân viên không hợp lệ',
            'plan_id.integer' => 'Gói đăng ký không hợp lệ',
            'commission_rate.integer' => 'Tỷ lệ hoa hồng giới thiệu không hợp lệ',
            'commission_rate.nullable' => 'Tỷ lệ hoa hồng giới thiệu không hợp lệ',
            'commission_rate.min' => 'Tỷ lệ hoa hồng giới thiệu tối thiểu là 0',
            'commission_rate.max' => 'Tỷ lệ hoa hồng giới thiệu tối đa là 100',
            'discount.integer' => 'Tỷ lệ giảm giá riêng không hợp lệ',
            'discount.nullable' => 'Tỷ lệ giảm giá riêng không hợp lệ',
            'discount.min' => 'Tỷ lệ giảm giá riêng tối thiểu là 0',
            'discount.max' => 'Tỷ lệ giảm giá riêng tối đa là 100',
            'u.integer' => 'Lưu lượng tải lên không hợp lệ',
            'd.integer' => 'Lưu lượng tải xuống không hợp lệ',
            'balance.integer' => 'Số dư không hợp lệ',
            'commission_balance.integer' => 'Số dư hoa hồng không hợp lệ',
            'password.min' => 'Mật khẩu phải có ít nhất 8 ký tự',
            'speed_limit.integer' => 'Giới hạn tốc độ không hợp lệ',
            'device_limit.integer' => 'Số lượng thiết bị không hợp lệ'
        ];

        return HookManager::filter('admin.user.update.messages', $messages, $this);
    }
}
