<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Order;

class OrderController extends Controller
{
    public function myOrders(Request $request)
    {
        $userId = $request->user()->id;

        $orders = Order::where('user_id', $userId)
            ->with(['items' => function($q) {
                $q->select('order_id', 'product_id', 'price', 'quantity');
            }])
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($orders);
    }
}
