<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\HomeController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\CartController;
use Illuminate\Http\Request;
use App\Http\Controllers\Api\CategoryController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// Test route
Route::get('/test', function () {
    return response()->json([
        'success' => true,
        'message' => 'API is working!',
        'timestamp' => now()
    ]);
});


// Category Routes (Public)
Route::prefix('categories')->group(function () {
    Route::get('/', [CategoryController::class, 'index']); // all categories
    Route::get('/{slug}', [CategoryController::class, 'show']); // single category
    Route::get('/{slug}/products', [CategoryController::class, 'getCategoryProducts']); // products by category
});

// Alternative direct route
Route::get('/category-products/{slug}', [CategoryController::class, 'getCategoryProducts']);



// Public Routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Product Routes (Public)
Route::prefix('products')->group(function () {
    Route::get('/', [ProductController::class, 'index']); // Get all products with filters
    Route::get('/{id}', [ProductController::class, 'show']); // Get single product details
});

// Quick access to top products (Public)
Route::get('/top-deals', [ProductController::class, 'topDeals']);
Route::get('/top-selling', [ProductController::class, 'topSelling']);

// Homepage Routes (Public)
Route::prefix('homepage')->group(function () {
    Route::get('/', [HomeController::class, 'index']);
    Route::get('/categories', [HomeController::class, 'categories']);
    Route::get('/top-deals', [HomeController::class, 'topDeals']);
    Route::get('/top-selling', [HomeController::class, 'topSelling']);
    Route::get('/banners', [HomeController::class, 'banners']);
});

// Protected Routes (Require Authentication)
Route::middleware('auth:sanctum')->group(function () {

    // --------------------------
    // Auth Routes
    // --------------------------
    Route::get('/profile', [AuthController::class, 'profile']);         // Fetch user profile
    Route::put('/profile', [AuthController::class, 'updateProfile']);   // Update user profile
    Route::post('/logout', [AuthController::class, 'logout']);

    // --------------------------
    // Cart Routes
    // --------------------------
    Route::prefix('cart')->group(function () {
        Route::get('/', [CartController::class, 'getCart']);
        Route::post('/add', [CartController::class, 'addToCart']);
        Route::post('/update', [CartController::class, 'updateQuantity']);
        Route::delete('/remove/{id}', [CartController::class, 'removeItem']);
        Route::delete('/clear', [CartController::class, 'clearCart']);
    });


    // --------------------------
    // Orders Routes
    // --------------------------
    Route::get('/orders/my-orders', function (Request $request) {
        $orders = \App\Models\Order::with('items')
            ->where('user_id', $request->user()->id)
            ->get();
        return response()->json($orders);
    });
});
