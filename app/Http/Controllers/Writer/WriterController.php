<?php

namespace App\Http\Controllers\Writer;

use App\Http\Controllers\Controller;
use Inertia\Inertia;

class WriterController extends Controller
{
    public function index()
    {
        return Inertia::render('Writer/Index', []);
    }
}
