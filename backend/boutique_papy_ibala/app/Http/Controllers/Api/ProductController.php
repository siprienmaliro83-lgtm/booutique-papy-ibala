<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\JsonResponse;

class ProductController extends Controller
{
    public function index(): JsonResponse
    {
        $search = request('search');
        $category = request('category');

        $products = Product::query()
            ->with('category')
            ->when($search, function ($query, $searchTerm) {
                $query->where(function ($subQuery) use ($searchTerm) {
                    $subQuery->where('nom', 'like', "%{$searchTerm}%")
                        ->orWhere('description', 'like', "%{$searchTerm}%")
                        ->orWhere('categorie', 'like', "%{$searchTerm}%");
                });
            })
            ->when($category, function ($query, $categoryName) {
                $query->where('categorie', $categoryName);
            })
            ->latest()
            ->get();

        return response()->json($products);
    }
}
