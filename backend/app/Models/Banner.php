<?php

// ============================================
// File: app/Models/Banner.php
// ============================================

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Banner extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'subtitle',
        'image_url',
        'button_text',
        'button_link',
        'position',
        'is_active',
        'display_order'
    ];

    protected $casts = [
        'is_active' => 'boolean',
    ];

    // Scope: Get active banners
    public function scopeActive($query)
    {
        return $query->where('is_active', true)->orderBy('display_order');
    }

    // Scope: Get banners by position
    public function scopeByPosition($query, $position)
    {
        return $query->where('position', $position)->where('is_active', true);
    }
}

// ============================================
// File: app/Models/NewsletterSubscriber.php
// ============================================

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class NewsletterSubscriber extends Model
{
    use HasFactory;

    public $timestamps = false;

    protected $fillable = [
        'email',
        'is_active',
        'subscribed_at'
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'subscribed_at' => 'datetime',
    ];

    // Scope: Get active subscribers
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }
}