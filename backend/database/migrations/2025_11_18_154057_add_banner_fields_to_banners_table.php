<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('banners', function (Blueprint $table) {
            // $table->string('button_link')->nullable(); // Already exists
            // $table->string('button_text')->nullable(); // Already exists
            // $table->integer('display_order')->default(1); // Commented out to avoid duplicate column error
            // $table->string('image_url')->nullable(); // Commented out to avoid duplicate column error
            // $table->boolean('is_active')->default(true); // Already exists
            // $table->string('position')->nullable(); // Commented out to avoid duplicate column error
            // $table->string('subtitle')->nullable(); // Commented out to avoid duplicate column error
            // $table->string('title')->nullable(); // Commented out to avoid duplicate column error
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('banners', function (Blueprint $table) {
            $table->dropColumn([
                // 'button_link', // Already exists
                // 'button_text', // Already exists
                // 'display_order', // Commented out to avoid duplicate column error
                // 'image_url', // Commented out to avoid duplicate column error
                // 'is_active', // Already exists
                // 'position', // Commented out to avoid duplicate column error
                // 'subtitle', // Commented out to avoid duplicate column error
                // 'title', // Commented out to avoid duplicate column error
            ]);
        });
    }
};
