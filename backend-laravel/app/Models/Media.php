<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Media extends Model
{
    protected $fillable = [
        'title',
        'type',
        'genres',
        'year',
        'rating',
        'detail',
    ];

    protected $casts = [
        'genres' => 'array',
        'year' => 'integer',
        'rating' => 'decimal:1',
    ];

    public function users(): BelongsToMany
    {
        return $this->belongsToMany(
            User::class,
            'collection_media'
        )->withTimestamps();
    }
}
