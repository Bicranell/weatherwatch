<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class weather extends Model
{
    protected $table = 'weather';
    public $timestamps = false;
    protected $fillable = [
        'location',
        'name',
        'data',
        'fetched_at'
    ];
    protected $casts = [
        'data' => 'array',
        'fetched_at' => 'datetime',
    ];
    public function scopeForLocation(Builder $query, string $key): Builder
    {
        return $query->where('location_key', $key);
    }
}
