<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class KnowledgeSave extends FormRequest
{
    /**
     * Get the validation rules that apply to the request.
     *
     * @return array
     */
    public function rules()
    {
        return [
            'category' => 'required',
            'language' => 'required',
            'title' => 'required',
            'body' => 'required',
            'show' => 'nullable|boolean'
        ];
    }

    public function messages()
    {
        return [
            'title.required' => 'Tiêu đề không được để trống',
            'category.required' => 'Danh mục không được để trống',
            'body.required' => 'Nội dung không được để trống',
            'language.required' => 'Ngôn ngữ không được để trống',
            'show.boolean' => 'Trạng thái hiển thị phải là giá trị đúng hoặc sai'
        ];
    }
}
