<?php

// File: app/Http/Controllers/HomeController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use App\Models\Banner;


class HomeController extends Controller
{
    /**
     * Get all homepage data
     * 
     * @return \Illuminate\Http\JsonResponse
     */
    public function index()
    {
        try {
            // Get featured categories (Top Categories section)
            $categories = Category::where('is_top_category', true)
                ->orderBy('id')
                ->select('id', 'name', 'slug', 'image')
                ->get();

            // Get top deals products
            $topDeals = Product::where('is_top_deal', true)
                ->with('category:id,name')
                ->select('id', 'name', 'slug', 'description', 'price', 'discount_percentage', 'image_url', 'category_id')
                ->take(4)
                ->get()
                ->map(function ($product) {
                    $discountedPrice = $product->discount_percentage > 0 
                        ? $product->price - ($product->price * $product->discount_percentage / 100)
                        : $product->price;
                    
                    $rawImage = $product->image_url ?? $product->thumbnail ?? null;
                    $imageUrl = null;
                    if ($rawImage) {
                        if (preg_match('/^https?:\/\//', $rawImage)) {
                            $imageUrl = $rawImage;
                        } else {
                            $imageUrl = url($rawImage);
                        }
                    }

                    return [
                        'id' => $product->id,
                        'name' => $product->name,
                        'slug' => $product->slug,
                        'description' => $product->description,
                        'price' => (float) $product->price,
                        'discounted_price' => (float) $discountedPrice,
                        'discount_percentage' => $product->discount_percentage,
                        'image_url' => $imageUrl,
                        'category' => $product->category ? $product->category->name : null,
                    ];
                });

            // Get top selling products
            $topSelling = Product::where('is_top_selling', true)
                ->with('category:id,name')
                ->select('id', 'name', 'slug', 'description', 'price', 'discount_percentage', 'image_url', 'category_id')
                ->take(4)
                ->get()
                ->map(function ($product) {
                    $discountedPrice = $product->discount_percentage > 0 
                        ? $product->price - ($product->price * $product->discount_percentage / 100)
                        : $product->price;
                    
                    $rawImage = $product->image_url ?? $product->thumbnail ?? null;
                    $imageUrl = null;
                    if ($rawImage) {
                        if (preg_match('/^https?:\/\//', $rawImage)) {
                            $imageUrl = $rawImage;
                        } else {
                            $imageUrl = url($rawImage);
                        }
                    }

                    return [
                        'id' => $product->id,
                        'name' => $product->name,
                        'slug' => $product->slug,
                        'description' => $product->description,
                        'price' => (float) $product->price,
                        'discounted_price' => (float) $discountedPrice,
                        'discount_percentage' => $product->discount_percentage,
                        'image_url' => $imageUrl,
                        'category' => $product->category ? $product->category->name : null,
                    ];
                });

            // Get active banners
            $banners = Banner::where('is_active', true)
                ->orderBy('display_order')
                ->select('id', 'title', 'subtitle', 'image_url', 'button_text', 'button_link', 'position')
                ->get();

            return response()->json([
                'success' => true,
                'data' => [
                    'categories' => $categories,
                    'topDeals' => $topDeals,
                    'topSelling' => $topSelling,
                    'banners' => $banners,
                ],
                'message' => 'Homepage data fetched successfully'
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch homepage data',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get featured categories only
     * 
     * @return \Illuminate\Http\JsonResponse
     */
    public function getCategories()
    {
        try {
            $categories = Category::where('is_top_category', true)
                ->orderBy('id')
                ->get();

            return response()->json([
                'success' => true,
                'data' => $categories,
                'message' => 'Categories fetched successfully'
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch categories',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get top deals products only
     * 
     * @return \Illuminate\Http\JsonResponse
     */
    public function getTopDeals()
    {
        try {
            $topDeals = Product::where('is_top_deal', true)
                ->with('category:id,name')
                ->get()
                ->map(function ($product) {
                    $discountedPrice = $product->discount_percentage > 0 
                        ? $product->price - ($product->price * $product->discount_percentage / 100)
                        : $product->price;
                    
                    return [
                        'id' => $product->id,
                        'name' => $product->name,
                        'slug' => $product->slug,
                        'description' => $product->description,
                        'price' => (float) $product->price,
                        'discounted_price' => (float) $discountedPrice,
                        'discount_percentage' => $product->discount_percentage,
                        'image_url' => $product->image_url,
                        'category' => $product->category ? $product->category->name : null,
                    ];
                });

            return response()->json([
                'success' => true,
                'data' => $topDeals,
                'message' => 'Top deals fetched successfully'
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch top deals',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get top selling products only
     * 
     * @return \Illuminate\Http\JsonResponse
     */
    public function getTopSelling()
    {
        try {
            $topSelling = Product::where('is_top_selling', true)
                ->with('category:id,name')
                ->get()
                ->map(function ($product) {
                    $discountedPrice = $product->discount_percentage > 0 
                        ? $product->price - ($product->price * $product->discount_percentage / 100)
                        : $product->price;
                    
                    return [
                        'id' => $product->id,
                        'name' => $product->name,
                        'slug' => $product->slug,
                        'description' => $product->description,
                        'price' => (float) $product->price,
                        'discounted_price' => (float) $discountedPrice,
                        'discount_percentage' => $product->discount_percentage,
                        'image_url' => $product->image_url,
                        'category' => $product->category ? $product->category->name : null,
                    ];
                });

            return response()->json([
                'success' => true,
                'data' => $topSelling,
                'message' => 'Top selling products fetched successfully'
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch top selling products',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get banners only
     * 
     * @return \Illuminate\Http\JsonResponse
     */
    public function getBanners()
    {
        try {
            $banners = Banner::where('is_active', true)
                ->orderBy('display_order')
                ->get();

            return response()->json([
                'success' => true,
                'data' => $banners,
                'message' => 'Banners fetched successfully'
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch banners',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}