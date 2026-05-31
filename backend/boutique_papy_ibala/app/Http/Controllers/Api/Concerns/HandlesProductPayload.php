<?php

namespace App\Http\Controllers\Api\Concerns;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

trait HandlesProductPayload
{
    protected function persistProduct(Product $product, Request $request): Product
    {
        $validated = $request->validated();
        $category = isset($validated['category_id'])
            ? Category::find($validated['category_id'])
            : null;

        if ($request->hasFile('image')) {
            if ($product->image && ! str_starts_with($product->image, 'http')) {
                Storage::disk('public')->delete($product->image);
            }

            $validated['image'] = $request->file('image')->store('products', 'public');
        } elseif (! empty($validated['image_url'])) {
            $validated['image'] = $validated['image_url'];
        } else {
            unset($validated['image']);
        }

        unset($validated['image_url']);
        $validated['categorie'] = $category?->nom ?? 'Collection';

        $product->fill($validated);
        $product->save();

        return $product->load('category');
    }
}
