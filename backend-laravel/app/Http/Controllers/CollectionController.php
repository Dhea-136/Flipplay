<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Media;
use Illuminate\Support\Facades\DB;
use App\Http\Resources\MediaResource;

class CollectionController extends Controller
{
    // GET: Menampilkan koleksi milik user
    public function index(User $user)
    {
        $collection = $user->mediaCollection()->get();

        return MediaResource::collection($collection);
    }

    // POST: Menambahkan media ke koleksi
    public function store(User $user, Media $media)
    {
        return DB::transaction(function () use ($user, $media) {

            $alreadyExists = $user->mediaCollection()
                ->where('media.id', $media->id)
                ->exists();

            if ($alreadyExists) {
                return response()->json([
                    'message' => 'Media sudah ada di koleksi pengguna.'
                ], 409);
            }

            $user->mediaCollection()->attach($media->id);

            return response()->json([
                'message' => 'Media berhasil ditambahkan ke koleksi.'
            ], 201);
        });
    }

    // DELETE: Menghapus media dari koleksi
    public function destroy(User $user, Media $media)
    {
        $deleted = $user->mediaCollection()
            ->detach($media->id);

        if (!$deleted) {
            return response()->json([
                'message' => 'Media tidak ditemukan dalam koleksi.'
            ], 404);
        }

        return response()->json([
            'message' => 'Media berhasil dihapus dari koleksi.'
        ], 200);
    }
}
