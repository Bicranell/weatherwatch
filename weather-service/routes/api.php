<?php

use App\Http\Controllers\WeatherController;
use Illuminate\Support\Facades\Route;

Route::get('/weather', [WeatherController::class, 'show']);

Route::post('/weather/refresh', [WeatherController::class, 'refresh']);

Route::get('/locations', [WeatherController::class, 'search']);
