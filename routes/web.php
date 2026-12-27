<?php

use Illuminate\Support\Facades\Route;

Route::inertia('/', 'home')->name('home');
Route::inertia('/faq', 'faq')->name('faq');
Route::inertia('/about', 'about')->name('about');
Route::inertia('/services', 'service/index')->name('services');
Route::inertia('/signin', 'customer/auth/signin')->name('signin');
Route::inertia('/signup', 'customer/auth/signup')->name('signup');


Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
    Route::inertia('user', 'customer/pages/index')->name('userdashbord');
});

require __DIR__ . '/settings.php';
