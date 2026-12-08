<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class ProductFormRequest extends FormRequest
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
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => 'required|string|max:255',
            'description' => 'required|string|max:1000',
            'price' => 'required|numeric|min:0',
            'featured_image' => 'nullable|image|mimes:jpeg,png,jpg,gif,svg|max:2048',
        ];
    }

    /**
     * Get the custom error messages for validation rules.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'name.required' => 'Por favor, ingrese el nombre del producto.',
            'name.string' => 'El nombre del producto debe ser solamente texto.',
            'name.max' => 'El nombre del producto no puede tener más de 255 caracteres.',
            'description.required' => 'Por favor, introdusca la descripción del producto.',
            'description.string' => 'La descripción del producto debe ser texto.',
            'description.max' => 'La descripción del producto no puede tener más de 1000 caracteres.',
            'price.required' => 'Por favor, introduzca el precio del producto.',
            'price.numeric' => 'El precio del producto debe ser un número.',
            'price.min' => 'El precio del producto no puede ser negativo.',
            'featured_image.image' => 'La imagen destacada debe ser un archivo de imagen válido.',
            'featured_image.mimes' => 'La imagen destacada debe ser un archivo de tipo: jpeg, png, jpg, gif, svg.',
            'featured_image.max' => 'La imagen destacada no puede superar los 2 MB.',
        ];
    }
}
