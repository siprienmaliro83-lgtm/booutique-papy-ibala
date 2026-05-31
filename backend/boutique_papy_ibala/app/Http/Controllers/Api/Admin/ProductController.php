<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Api\Concerns\HandlesProductPayload;
use App\Http\Controllers\Controller;
use App\Http\Requests\StoreProductRequest;
use App\Http\Requests\UpdateProductRequest;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{
    use HandlesProductPayload;

    public function index(): JsonResponse
    {
        return response()->json(
            Product::with('category')->latest()->get()
        );
    }

    public function store(StoreProductRequest $request): JsonResponse
    {
        $product = $this->persistProduct(new Product(), $request);

        return response()->json([
            'message' => 'Produit ajoute avec succes.',
            'product' => $product,
        ], 201);
    }

    public function update(UpdateProductRequest $request, Product $product): JsonResponse
    {
        $product = $this->persistProduct($product, $request);

        return response()->json([
            'message' => 'Produit mis a jour avec succes.',
            'product' => $product,
        ]);
    }

    public function destroy(Product $product): JsonResponse
    {
        if ($product->image && ! str_starts_with($product->image, 'http')) {
            Storage::disk('public')->delete($product->image);
        }

        $product->delete();

        return response()->json([
            'message' => 'Produit supprime avec succes.',
        ]);
    }
}
