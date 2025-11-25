<?php

// ============================================
// File: app/Models/Product.php
// ============================================

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    use HasFactory;

    protected $fillable = [
        'category_id',
        'name',
        'description',
        'price',
        'discount_percentage',
        'discounted_price',
        'image_url',
        'stock',
        'is_active'
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'discount_percentage' => 'integer',
        'discounted_price' => 'decimal:2',
        'stock' => 'integer',
        'is_active' => 'boolean',
    ];

    /**
     * Boot method to calculate discounted price
     */
    protected static function boot()
    {
        parent::boot();

        static::saving(function ($product) {
            if ($product->discount_percentage > 0) {
                $product->discounted_price = $product->price - ($product->price * $product->discount_percentage / 100);
            } else {
                $product->discounted_price = $product->price;
            }
        });
    }

    /**
     * Get the category this product belongs to
     */
    public function category()
    {
        return $this->belongsTo(Category::class);
    }
}