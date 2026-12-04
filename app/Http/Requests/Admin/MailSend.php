<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class MailSend extends FormRequest
{
    /**
     * Get the validation rules that apply to the request.
     *
     * @return array
     */
    public function rules()
    {
        return [
            'type' => 'required|in:1,2,3,4',
            'subject' => 'required',
            'content' => 'required',
            'receiver' => 'array'
        ];
    }

    public function messages()
    {
        return [
            'type.required' => 'Loại gửi không được để trống',
            'type.in' => 'Loại gửi không hợp lệ',
            'subject.required' => 'Chủ đề không được để trống',
            'content.required' => 'Nội dung không được để trống',
            'receiver.array' => 'Danh sách người nhận không hợp lệ'
        ];
    }
}
