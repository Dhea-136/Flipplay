<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreMediaRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'title' => 'required|string|max:255|unique:media,title',
            'type' => 'required|in:anime,drama,manga,lightnovel',
            'genres' => 'required|array|min:1',
            'genres.*' => 'required|string',
            'year' => 'required|integer|min:1900|max:2100',
            'rating' => 'nullable|numeric|min:0|max:10',
            'detail' => 'nullable|string',
        ];
    }

    public function messages(): array
    {
        return [
            'title.required' => 'Judul media wajib diisi.',
            'title.unique' => 'Judul media sudah tersedia.',
            'type.required' => 'Jenis media wajib diisi.',
            'genres.required' => 'Genre wajib diisi.',
            'year.required' => 'Tahun rilis wajib diisi.',
        ];
    }
}
