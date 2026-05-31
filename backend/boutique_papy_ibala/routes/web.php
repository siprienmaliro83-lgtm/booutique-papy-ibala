<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'name' => 'Boutique Papy Ibala API',
        'status' => 'ok',
    ]);
});
