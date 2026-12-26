<?php

// app/Services/WeatherService.php
// Lapisan service: logika bisnis cuaca. Tidak mengenal request atau response HTTP.

namespace App\Services;

use App\Exceptions\OpenMeteoUnavailable;
use App\Models\Weather;
use Illuminate\Support\Facades\Log;

class WeatherService
{
    public function __construct(
        private OpenMeteoClient $client,
        private EventPublisher $publisher,
    ) {}

    // Pakai data tersimpan. Kalau belum ada, ambil dari Open-Meteo.
    public function getWeather(float $lat, float $lon, string $name): Weather
    {
        return Weather::forLocation($this->key($lat, $lon))->first()
            ?? $this->fetch($lat, $lon, $name);
    }

    // Manual refresh. Kalau Open-Meteo gagal, kembalikan data terakhir.
    public function refreshWeather(float $lat, float $lon, string $name): array
    {
        try {
            $weather = $this->fetch($lat, $lon, $name);
        } catch (OpenMeteoUnavailable $e) {
            $old = Weather::forLocation($this->key($lat, $lon))->first();
            if (! $old) {
                throw $e;
            }
            Log::warning('Memakai data cuaca terakhir', ['error' => $e->getMessage()]);

            return ['weather' => $old, 'stale' => true];
        }

        $this->publisher->weatherUpdated([
            'location_key' => $weather->location_key,
            'name' => $weather->name,
            'updated_at' => $weather->fetched_at->toIso8601String(),
        ]);

        return ['weather' => $weather, 'stale' => false];
    }

    public function searchLocations(string $query): array
    {
        return $this->client->search($query);
    }

    private function fetch(float $lat, float $lon, string $name): Weather
    {
        return Weather::updateOrCreate(
            ['location_key' => $this->key($lat, $lon)],
            ['name' => $name, 'data' => $this->client->forecast($lat, $lon), 'fetched_at' => now()],
        );
    }

    private function key(float $lat, float $lon): string
    {
        return sprintf('%.2F,%.2F', $lat, $lon);
    }
}
