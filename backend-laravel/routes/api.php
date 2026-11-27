<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\MediaController;
use App\Http\Controllers\CollectionController;
use App\Http\Controllers\UserController;

Route::post('/users', [UserController::class, 'store']);
Route::get('/users', [UserController::class, 'index']);

// CRUD Media
Route::apiResource('media', MediaController::class)
    ->parameters(['media' => 'media']);

// Koleksi User
Route::get(
    '/users/{user}/collection',
    [CollectionController::class, 'index']
);

Route::post(
    '/users/{user}/collection/{media}',
    [CollectionController::class, 'store']
);

Route::delete(
    '/users/{user}/collection/{media}',
    [CollectionController::class, 'destroy']
);
