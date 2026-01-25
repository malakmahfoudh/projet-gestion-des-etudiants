<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\StudentController;

Route::get('/', function () {
    return view('welcome');
});

// Lister les étudiants
Route::get('/api/students', [StudentController::class, 'index']);

// Ajouter un étudiant (POST)
Route::post('/api/students', [StudentController::class, 'store']);
