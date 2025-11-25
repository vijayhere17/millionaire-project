<?php

namespace App\Http\Controllers\Api; // or App\Http\Controllers

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Cart;
use App\Models\Product;

class CartController extends Controller
{
    public function getCart()
    {
        $cartItems = Cart::with('product')
            ->where('user_id', auth()->id())
            ->get();

        // Normalize response so frontend has consistent product fields
        $payload = $cartItems->map(function ($ci) {
            $p = $ci->product;

            if (!$p) {
                return [
                    'product' => null,
                    'quantity' => $ci->quantity,
                    'product_id' => $ci->product_id,
                ];
            }

            // determine image field (support thumbnail, image_url, image)
            $rawImage = $p->image_url ?? $p->thumbnail ?? ($p->image ?? null);
            $imageUrl = null;
            if ($rawImage) {
                // if already absolute URL, use it; otherwise prefix with app url
                if (preg_match('/^https?:\/\//', $rawImage)) {
                    $imageUrl = $rawImage;
                } else {
                    $imageUrl = url($rawImage);
                }
            }

            // compute discounted price if model provides accessor
            $discounted = null;
            if (isset($p->discounted_price)) {
                $discounted = $p->discounted_price;
            } elseif (isset($p->discount_price)) {
                $discounted = $p->discount_price;
            }

            return [
                'product' => [
                    'id' => $p->id,
                    'name' => $p->name,
                    'description' => $p->description ?? null,
                    'price' => $p->price ?? null,
                    'discounted_price' => $discounted ?? ($p->price ?? null),
                    'image_url' => $imageUrl,
                ],
                'quantity' => $ci->quantity,
                'product_id' => $ci->product_id,
            ];
        });

        return response()->json($payload);
    }

    public function addToCart(Request $request)
    {
        $cart = Cart::where('user_id', auth()->id())
                    ->where('product_id', $request->product_id)
                    ->first();

        if ($cart) {
            $cart->quantity += 1;
            $cart->save();
        } else {
            Cart::create([
                'user_id' => auth()->id(),
                'product_id' => $request->product_id,
                'quantity' => 1,
            ]);
        }

        return response()->json(['message' => 'Added to cart']);
    }

    public function updateQuantity(Request $request)
    {
        $cart = Cart::where('user_id', auth()->id())
                    ->where('product_id', $request->product_id)
                    ->first();

        if (!$cart) return response()->json(['message' => 'Not found'], 404);

        $cart->quantity = $request->quantity;
        $cart->save();

        return response()->json(['message' => 'Quantity updated']);
    }

    public function removeItem($product_id)
    {
        Cart::where('user_id', auth()->id())
            ->where('product_id', $product_id)
            ->delete();

        return response()->json(['message' => 'Item removed']);
    }

    // Clear all cart items for authenticated user
    public function clearCart()
    {
        Cart::where('user_id', auth()->id())->delete();
        return response()->json(['message' => 'Cart cleared']);
    }
}
