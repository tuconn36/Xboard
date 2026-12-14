<?php

namespace App\Http\Requests\Admin;

use App\Models\Plan;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Contracts\Validation\Validator;
use Illuminate\Http\Exceptions\HttpResponseException;

class PlanSave extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     */
    public function rules(): array
    {
        return [
            'id' => 'nullable|integer',
            'name' => 'required|string|max:255',
            'content' => 'nullable|string',
            'reset_traffic_method' => 'integer|nullable',
            'transfer_enable' => 'integer|required|min:1',
            'prices' => 'nullable|array',
            'prices.*' => 'nullable|numeric|min:0',
            'group_id' => 'integer|nullable',
            'speed_limit' => 'integer|nullable|min:0',
            'device_limit' => 'integer|nullable|min:0',
            'capacity_limit' => 'integer|nullable|min:0',
            'tags' => 'array|nullable',
        ];
    }

    /**
     * Configure the validator instance.
     */
    public function withValidator(Validator $validator): void
    {
        $validator->after(function (Validator $validator) {
            $this->validatePrices($validator);
        });
    }

    /**
     * 验证价格配置
     */
    protected function validatePrices(Validator $validator): void
    {
        $prices = $this->input('prices', []);
        
        if (empty($prices)) {
            return;
        }

        // 获取所有有效的周期
        $validPeriods = array_keys(Plan::getAvailablePeriods());
        
        foreach ($prices as $period => $price) {
            // 验证周期是否有效
            if (!in_array($period, $validPeriods)) {
                $validator->errors()->add(
                    "prices.{$period}", 
                    "Chu kỳ đăng ký không được hỗ trợ: {$period}"
                );
                continue;
            }

            // 价格可以为 null、空字符串或大于 0 的数字
            if ($price !== null && $price !== '') {
                // 转换为数字进行验证
                $numericPrice = is_numeric($price) ? (float) $price : null;
                
                if ($numericPrice === null) {
                    $validator->errors()->add(
                        "prices.{$period}", 
                        "Giá phải là một số"
                    );
                } elseif ($numericPrice < 0) {
                    $validator->errors()->add(
                        "prices.{$period}", 
                        "Giá phải lớn hơn hoặc bằng 0 (để trống nếu không dùng chu kỳ này)"
                    );
                }
            }
        }
    }

    /**
     * 处理验证后的数据
     */
    protected function passedValidation(): void
    {
        // 清理和格式化价格数据
        $prices = $this->input('prices', []);
        $cleanedPrices = [];

        foreach ($prices as $period => $price) {
            // 只保留有效的正数价格
            if ($price !== null && $price !== '' && is_numeric($price)) {
                $numericPrice = (float) $price;
                if ($numericPrice > 0) {
                    // 转换为浮点数并保留两位小数
                    $cleanedPrices[$period] = round($numericPrice, 2);
                }
            }
        }

        // 更新请求中的价格数据
        $this->merge(['prices' => $cleanedPrices]);
    }

    /**
     * Get custom error messages for validator errors.
     */
    public function messages(): array
    {
        return [
            'name.required' => 'Tên gói không được để trống',
            'name.max' => 'Tên gói không được dài quá 255 ký tự',
            'transfer_enable.required' => 'Hạn mức lưu lượng không được để trống',
            'transfer_enable.integer' => 'Hạn mức lưu lượng phải là số nguyên',
            'transfer_enable.min' => 'Hạn mức lưu lượng phải lớn hơn 0',
            'prices.array' => 'Cấu hình giá không hợp lệ',
            'prices.*.numeric' => 'Giá phải là một số',
            'prices.*.min' => 'Giá không được là số âm',
            'group_id.integer' => 'ID nhóm quyền phải là số nguyên',
            'speed_limit.integer' => 'Giới hạn tốc độ phải là số nguyên',
            'speed_limit.min' => 'Giới hạn tốc độ không được là số âm',
            'device_limit.integer' => 'Giới hạn thiết bị phải là số nguyên',
            'device_limit.min' => 'Giới hạn thiết bị không được là số âm',
            'capacity_limit.integer' => 'Giới hạn số lượng phải là số nguyên',
            'capacity_limit.min' => 'Giới hạn số lượng không được là số âm',
            'tags.array' => 'Danh sách thẻ phải là một mảng',
        ];
    }

    /**
     * Handle a failed validation attempt.
     */
    protected function failedValidation(Validator $validator): void
    {
        throw new HttpResponseException(
            response()->json([
                'data' => false,
                'message' => $validator->errors()->first(),
                'errors' => $validator->errors()->toArray()
            ], 422)
        );
    }
}
