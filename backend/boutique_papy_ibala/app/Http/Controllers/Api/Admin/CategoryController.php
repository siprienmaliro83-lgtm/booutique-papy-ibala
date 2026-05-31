<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreCategoryRequest;
use App\Http\Requests\UpdateCategoryRequest;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\JsonResponse;

class CategoryController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(
            Category::query()
                ->withCount('products')
                ->orderBy('nom')
                ->get()
        );
    }

    public function store(StoreCategoryRequest $request): JsonResponse
    {
        $category = Category::create($request->validated());

        return response()->json([
            'message' => 'Categorie ajoutee avec succes.',
            'category' => $category,
        ], 201);
    }

    public function update(UpdateCategoryRequest $request, Category $category): JsonResponse
    {
        $oldName = $category->nom;
        $category->update($request->validated());

        Product::where('categorie', $oldName)->update([
            'categorie' => $category->nom,
        ]);

        return response()->json([
            'message' => 'Categorie mise a jour avec succes.',
            'category' => $category->fresh(),
        ]);
    }

    public function destroy(Category $category): JsonResponse
    {
        Product::where('category_id', $category->id)->update([
            'category_id' => null,
            'categorie' => 'Collection',
        ]);

        $category->delete();

        return response()->json([
            'message' => 'Categorie supprimee avec succes.',
        ]);
    }
}
