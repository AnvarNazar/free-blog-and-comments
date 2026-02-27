<?php

use App\Http\Controllers\Blog\HomeController;
use App\Http\Controllers\Writer\BlogController;
use App\Http\Controllers\Writer\ImageController;
use App\Http\Controllers\Writer\WriterController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', [HomeController::class, 'index'])->name('home');

Route::prefix('writer')->name('writer.')->group(function () {
    Route::get('', [WriterController::class, 'index'])->name('index');
    Route::prefix('image')->name('image.')->group(function () {
        Route::get('/', [ImageController::class, 'index'])->name('index');
    });
    Route::prefix('blog')->name('blog.')->group(function () {
        Route::get('/', [BlogController::class, 'index'])->name('index');
    });
});
