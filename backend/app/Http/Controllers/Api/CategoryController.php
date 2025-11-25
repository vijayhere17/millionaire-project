<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Category;
use App\Models\Product;

class CategoryController extends Controller
{
    /**
     * Get all categories
     */
    public function index()
    {
        try {
            $categories = Category::where('status', 1) // FIXED
                ->withCount('products')
                ->orderBy('name')
                ->get();

            return response()->json([
                'success' => true,
                'data' => [
                    'categories' => $categories
                ]
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch categories',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get products by category slug
     */
    /**
 * Get products by category slug
 */
public function getCategoryProducts($slug)
{
    try {
        // Find category by slug
        $category = Category::where('slug', $slug)
            ->where('status', 1)
            ->first();

        if (!$category) {
            return response()->json([
                'success' => false,
                'message' => 'Category not found'
            ], 404);
        }

        // Get products for this category
        $products = Product::where('category_id', $category->id)
            ->where('status', 1)
            ->select(
                'id',
                'name',
                'slug',
                'description',
                'price',
                'discount_percentage',
                'discount_price',
                'image_url',
                'thumbnail',
                'stock'
            )
            ->get();

        return response()->json([
            'success' => true,
            'data' => [
                'category' => [
                    'id' => $category->id,
                    'name' => $category->name,
                    'slug' => $category->slug,
                ],
                'products' => $products
            ]
        ]);
    } catch (\Exception $e) {
        return response()->json([
            'success' => false,
            'message' => 'Failed to fetch category products',
            'error' => $e->getMessage()
        ], 500);
    }
}


    /**
     * Get single category by slug
     */
    public function show($slug)
    {
        try {
            $category = Category::where('slug', $slug)
                ->where('status', 1) // FIXED
                ->withCount('products')
                ->first();

            if (!$category) {
                return response()->json([
                    'success' => false,
                    'message' => 'Category not found'
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data' => [
                    'category' => $category
                ]
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch category',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
