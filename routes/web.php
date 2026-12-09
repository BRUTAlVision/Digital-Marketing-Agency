<?php

use App\Http\Controllers\HomeController;
use Illuminate\Support\Facades\Route;

Route::get('/', HomeController::class)->name('home');
Route::view('/services', 'pages.services')->name('services');
Route::view('/why-us', 'pages.why-us')->name('why-us');
Route::view('/contact', 'pages.contact')->name('contact');
