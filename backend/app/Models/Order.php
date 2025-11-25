<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    protected $fillable = [
        'user_id', 'total_amount', 'discount_amount', 'coupon_code', 'payment_method', 'payment_status', 'status'
    ];

    public function items()
    {
        return $this->hasMany(OrderItem::class);
    }
}
