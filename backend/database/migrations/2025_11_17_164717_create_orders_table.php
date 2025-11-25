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
       Schema::create('orders', function (Blueprint $table) {
    $table->id();
    $table->unsignedBigInteger('user_id');
    $table->decimal('total_amount', 10, 2);
    $table->decimal('discount_amount', 10, 2)->nullable();
    $table->string('coupon_code', 100)->nullable();
    $table->string('payment_method', 50); // USDT / COD
    $table->string('payment_status', 50)->default('Pending'); // Pending / Completed
    $table->string('status', 50)->default('Pending'); // Pending / Approved / Delivered
    $table->timestamps();

    $table->foreign('user_id')->references('id')->on('users')->onDelete('cascade');
});

    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};
