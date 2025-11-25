<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('products', function (Blueprint $table) {

            // Add new fields only if they don't exist
            if (!Schema::hasColumn('products', 'images')) {
                $table->json('images')->nullable()->after('image_url');
            }

            if (!Schema::hasColumn('products', 'colors')) {
                $table->json('colors')->nullable()->after('images');
            }

            if (!Schema::hasColumn('products', 'sizes')) {
                $table->json('sizes')->nullable()->after('colors');
            }

            if (!Schema::hasColumn('products', 'details')) {
                $table->json('details')->nullable()->after('sizes');
            }

            if (!Schema::hasColumn('products', 'rating')) {
                $table->decimal('rating', 3, 2)->default(4.5)->after('details');
            }
        });
    }

    public function down(): void
    {
        Schema::table('products', function (Blueprint $table) {
            // Safely drop columns only if they exist
            if (Schema::hasColumn('products', 'images')) {
                $table->dropColumn('images');
            }
            if (Schema::hasColumn('products', 'colors')) {
                $table->dropColumn('colors');
            }
            if (Schema::hasColumn('products', 'sizes')) {
                $table->dropColumn('sizes');
            }
            if (Schema::hasColumn('products', 'details')) {
                $table->dropColumn('details');
            }
            if (Schema::hasColumn('products', 'rating')) {
                $table->dropColumn('rating');
            }
        });
    }
};
