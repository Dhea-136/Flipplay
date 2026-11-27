<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateMediaRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $media = $this->route('media');

        return [
            'title' => [
                'sometimes',
                'required',
                'string',
                'max:255',
                Rule::unique('media', 'title')->ignore($media),
            ],

            'type' => [
                'sometimes',
                'required',
                'in:anime,drama,manga,lightnovel',
            ],

            'genres' => 'sometimes|required|array|min:1',
            'genres.*' => 'required|string',
            'year' => 'sometimes|required|integer|min:1900|max:2100',
            'rating' => 'sometimes|nullable|numeric|min:0|max:10',
            'detail' => 'sometimes|nullable|string',
        ];
    }
}
