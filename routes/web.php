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
    Route::inertia('user', 'customer/pages/index')->name('userdashboard');
    
   Route::prefix('admin')->name('admin.')->group(function () { // add role/gate middleware here
        Route::inertia('/', 'admin/pages/index')->name('dashboard');
        Route::inertia('bookings', 'admin/pages/bookings')->name('bookings');
        Route::inertia('providers', 'admin/pages/providers')->name('providers');
        Route::inertia('payments', 'admin/pages/payments')->name('payments');
        Route::inertia('reviews', 'admin/pages/reviews')->name('reviews');
        Route::inertia('complaints', 'admin/pages/complaints')->name('complaints');
        Route::inertia('customers', 'admin/pages/customer')->name('customer');
    });
});

require __DIR__ . '/settings.php';
