<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('sepay_deposits', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->unsignedBigInteger('user_id')->index();
            $table->unsignedBigInteger('payment_id');
            $table->string('payment_code', 32)->unique();
            $table->unsignedInteger('amount');
            $table->string('bank');
            $table->string('account');
            $table->string('account_name');
            $table->unsignedTinyInteger('status')->default(0);
            $table->string('transaction_id', 100)->nullable()->unique();
            $table->unsignedInteger('created_at');
            $table->unsignedInteger('paid_at')->nullable();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('sepay_deposits');
    }
};
