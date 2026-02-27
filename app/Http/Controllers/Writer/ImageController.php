<?php

namespace App\Http\Controllers\Writer;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class ImageController extends Controller
{
    public function index()
    {
        $image_count = DB::table('images')->count();
        $images = DB::table('images')->orderByDesc('created_at')->paginate(perPage: 20, page: 1);
        return Inertia::render('Writer/Image/Index', [
            'images' => $images,
            'image_count' => $image_count,
            'page' => request()->page,

        ]);
    }
}
