<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Category;
use App\Models\Product;
use App\Models\Banner;

class HomepageSeeder extends Seeder
{
    public function run(): void
    {
        // Disable foreign key checks
        \DB::statement('SET FOREIGN_KEY_CHECKS=0');

        // Clear existing data
        \DB::table('categories')->truncate();
        \DB::table('products')->truncate();
        \DB::table('banners')->truncate();

        // Re-enable foreign key checks
        \DB::statement('SET FOREIGN_KEY_CHECKS=1');

        // Seed categories
        Category::insert([
            [
                'name' => 'Electronics',
                'slug' => 'electronics',
                'image' => 'https://via.placeholder.com/300',
                'is_top_category' => true,
                'parent_id' => null,
            ],
            [
                'name' => 'Fashion',
                'slug' => 'fashion',
                'image' => 'https://via.placeholder.com/300',
                'is_top_category' => true,
                'parent_id' => null,
            ],
        ]);

        // Seed products
        Product::insert([
            [
                'name' => 'Smartphone',
                'slug' => 'smartphone',
                'description' => 'Latest smartphone',
                'price' => 699.99,
                'discount_percentage' => 10,
                'image_url' => 'https://via.placeholder.com/300',
                'thumbnail' => 'https://via.placeholder.com/300',
                'category_id' => 1,
                'is_top_deal' => true,
                'is_top_selling' => true,
                'stock' => 100,
            ],
            [
                'name' => 'T-Shirt',
                'slug' => 't-shirt',
                'description' => 'Cool t-shirt',
                'price' => 19.99,
                'discount_percentage' => 0,
                'image_url' => 'https://via.placeholder.com/300',
                'thumbnail' => 'https://via.placeholder.com/300',
                'category_id' => 2,
                'is_top_deal' => true,
                'is_top_selling' => false,
                'stock' => 200,
            ],
        ]);

        // Seed banners
        Banner::insert([
            [
                'title' => 'Big Sale!',
                'subtitle' => 'Up to 50% off',
                'image_url' => 'https://via.placeholder.com/1200x400',
                'button_text' => 'Shop Now',
                'button_link' => '/',
                'position' => 'hero',
                'is_active' => true,
                'display_order' => 1,
            ],
        ]);
    }
}
