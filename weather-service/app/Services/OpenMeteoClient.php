<?php

namespace App\Services;

use App\Exceptions\OpenMeteoUnavailable;
use Exception;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Http\Client\RequestException;
use Illuminate\Support\Facades\Http;
use Throwable;

class OpenMeteoClient
{
    private const RETRYABLE = [408, 429, 502, 503, 504];

    public function search(string $query): array
    {
        return $this->get(config('services.open_meteo.geocoding_url'), [
            'name' => $query,
            'count' => 5,
        ])['results'] ?? [];
    }

    public function forecast(float $lat, float $lon): array
    {
        return $this->get(config('services.open_meteo.forecast_url'), [
            'latitude' => $lat,
            'longitude' => $lon,
            'current' => 'temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m',
            'daily' => 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',
            'timezone' => 'auto',
        ]);
    }

    private function get(string $url, array $params): array
    {
        try {
            $response = Http::timeout(5)
                ->retry(
                    2,
                    fn(int $attempt, Exception $exception) => $attempt * 100,
                    fn(Throwable $exception) => $this->shouldRetry($exception),
                    throw: false,
                )
                ->get($url, $params);
        } catch (ConnectionException $exception) {
            throw new OpenMeteoUnavailable('Open-Meteo tidak menjawab', 0, $exception);
        }
        if ($response->successful()) {
            return $response->json();
        }
        throw new OpenMeteoUnavailable("Open-Meteo menjawab {$response->status()}");
    }

    private function shouldRetry(Throwable $exception): bool
    {
        if ($exception instanceof ConnectionException) {
            return true;
        }
        return $exception instanceof RequestException
            && in_array($exception->response->status(), self::RETRYABLE, true);
    }
}
