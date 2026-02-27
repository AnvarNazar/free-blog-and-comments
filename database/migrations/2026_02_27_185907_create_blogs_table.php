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
        Schema::create('blogs', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('visits')->default(0);
            $table->unsignedBigInteger('comments')->default(0);
            $table->unsignedBigInteger('likes')->default(0);
            $table->string('slug')->unique();
            $table->string('title');
            $table->text('description');
            $table->text('content');
            $table->foreignId('user_id')->constrained()->restrictOnDelete();
            $table->foreignId('cover')->constrained('images', 'id')->restrictOnDelete();
            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('blogs');
    }
};
