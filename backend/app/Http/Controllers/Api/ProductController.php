<?php

// File: app/Http/Controllers/Api/ProductController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Category;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    /**
     * Get single product details with related products
     *
     * @param int $id
     * @return \Illuminate\Http\JsonResponse
     */
    public function show($id)
    {
        try {
            $product = Product::with('category')->find($id);

            if (!$product) {
                return response()->json([
                    'success' => false,
                    'message' => 'Product not found'
                ], 404);
            }

            // Handle images - check if it's already an array or needs decoding
            $images = $product->images;
            if (is_string($images)) {
                $images = json_decode($images, true);
            }
            // If still no images or empty, try using image_url or thumbnail as fallback
            if (empty($images)) {
                $rawImage = $product->image_url ?? $product->thumbnail ?? null;
                if ($rawImage) {
                    if (preg_match('/^https?:\/\//', $rawImage)) {
                        $images = [$rawImage];
                    } else {
                        $images = [url($rawImage)];
                    }
                } else {
                    $images = [null];
                }
            }

            // Handle colors
            $colors = $product->colors;
            if (is_string($colors)) {
                $colors = json_decode($colors, true);
            }
            if (empty($colors)) {
                $colors = ['#FFFFFF', '#000000', '#808080'];
            }

            // Handle sizes
            $sizes = $product->sizes;
            if (is_string($sizes)) {
                $sizes = json_decode($sizes, true);
            }
            if (empty($sizes)) {
                $sizes = ['Small', 'Medium', 'Large', 'X-Large'];
            }

            // Handle details
            $details = $product->details;
            if (is_string($details)) {
                $details = json_decode($details, true);
            }
            if (empty($details)) {
                $details = [
                    'High-quality material',
                    'Comfortable fit',
                    'Machine washable',
                    'Imported',
                    'Available in multiple colors'
                ];
            }

            // Format product data
            $productData = [
                'id' => $product->id,
                'name' => $product->name,
                'slug' => $product->slug,
                'description' => $product->description,
                'price' => (float) $product->price,
                'discounted_price' => (float) ($product->discount_percentage > 0 
                    ? $product->price - ($product->price * $product->discount_percentage / 100)
                    : $product->price),
                'discount_percentage' => $product->discount_percentage,
                'image_url' => ($product->image_url && preg_match('/^https?:\/\//', $product->image_url)) ? $product->image_url : ($product->image_url ? url($product->image_url) : ($product->thumbnail ? url($product->thumbnail) : null)),
                'images' => $images,
                'category' => $product->category ? $product->category->name : null,
                'category_id' => $product->category_id,
                'rating' => $product->rating ?? 4.5,
                'stock_quantity' => $product->stock_quantity,
                'colors' => $colors,
                'sizes' => $sizes,
                'details' => $details,
            ];

            // Get related products (same category, excluding current product)
            $relatedProducts = Product::where('category_id', $product->category_id)
                ->where('id', '!=', $product->id)
                ->take(4)
                ->get()
                ->map(function ($item) {
                    return [
                        'id' => $item->id,
                        'name' => $item->name,
                        'slug' => $item->slug,
                        'description' => $item->description,
                        'price' => (float) $item->price,
                        'discounted_price' => (float) ($item->discount_percentage > 0 
                            ? $item->price - ($item->price * $item->discount_percentage / 100)
                            : $item->price),
                        'discount_percentage' => $item->discount_percentage,
                        'image_url' => ($item->image_url && preg_match('/^https?:\/\//', $item->image_url)) ? $item->image_url : ($item->image_url ? url($item->image_url) : ($item->thumbnail ? url($item->thumbnail) : null)),
                    ];
                });

            return response()->json([
                'success' => true,
                'data' => [
                    'product' => $productData,
                    'relatedProducts' => $relatedProducts
                ],
                'message' => 'Product fetched successfully'
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch product',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get all products with filters
     *
     * @param Request $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function index(Request $request)
    {
        try {
            $query = Product::with('category');

            // Filter by category
            if ($request->has('category_id')) {
                $query->where('category_id', $request->category_id);
            }

            // Filter by search term
            if ($request->has('search')) {
                $search = $request->search;
                $query->where(function($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                      ->orWhere('description', 'like', "%{$search}%");
                });
            }

            // Filter by price range
            if ($request->has('min_price')) {
                $query->where('price', '>=', $request->min_price);
            }
            if ($request->has('max_price')) {
                $query->where('price', '<=', $request->max_price);
            }

            // Sort
            $sortBy = $request->get('sort_by', 'created_at');
            $sortOrder = $request->get('sort_order', 'desc');
            $query->orderBy($sortBy, $sortOrder);

            // Paginate
            $perPage = $request->get('per_page', 12);
            $products = $query->paginate($perPage);

            // Format products
            $formattedProducts = $products->getCollection()->map(function ($product) {
                return [
                    'id' => $product->id,
                    'name' => $product->name,
                    'slug' => $product->slug,
                    'description' => $product->description,
                    'price' => (float) $product->price,
                    'discounted_price' => (float) ($product->discount_percentage > 0 
                        ? $product->price - ($product->price * $product->discount_percentage / 100)
                        : $product->price),
                    'discount_percentage' => $product->discount_percentage,
                    'image_url' => $product->image_url,
                    'category' => $product->category ? $product->category->name : null,
                    'rating' => $product->rating ?? 4.5,
                ];
            });

            return response()->json([
                'success' => true,
                'data' => $formattedProducts,
                'pagination' => [
                    'total' => $products->total(),
                    'per_page' => $products->perPage(),
                    'current_page' => $products->currentPage(),
                    'last_page' => $products->lastPage(),
                ],
                'message' => 'Products fetched successfully'
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch products',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get top deals products
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function topDeals()
    {
        try {
            $products = Product::where('is_top_deal', true)
                ->with('category')
                ->take(8)
                ->get()
                ->map(function ($product) {
                    return [
                        'id' => $product->id,
                        'name' => $product->name,
                        'slug' => $product->slug,
                        'description' => $product->description,
                        'price' => (float) $product->price,
                        'discounted_price' => (float) ($product->discount_percentage > 0 
                            ? $product->price - ($product->price * $product->discount_percentage / 100)
                            : $product->price),
                        'discount_percentage' => $product->discount_percentage,
                        'image_url' => $product->image_url,
                        'category' => $product->category ? $product->category->name : null,
                    ];
                });

            return response()->json([
                'success' => true,
                'data' => $products,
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
     * Get top selling products
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function topSelling()
    {
        try {
            $products = Product::where('is_top_selling', true)
                ->with('category')
                ->take(8)
                ->get()
                ->map(function ($product) {
                    return [
                        'id' => $product->id,
                        'name' => $product->name,
                        'slug' => $product->slug,
                        'description' => $product->description,
                        'price' => (float) $product->price,
                        'discounted_price' => (float) ($product->discount_percentage > 0 
                            ? $product->price - ($product->price * $product->discount_percentage / 100)
                            : $product->price),
                        'discount_percentage' => $product->discount_percentage,
                        'image_url' => $product->image_url,
                        'category' => $product->category ? $product->category->name : null,
                    ];
                });

            return response()->json([
                'success' => true,
                'data' => $products,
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
}