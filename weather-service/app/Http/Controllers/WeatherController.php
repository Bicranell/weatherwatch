<?php

namespace App\Http\Controllers;

use App\Exceptions\OpenMeteoUnavailable;
use App\Http\Requests\LocationRequest;
use App\Http\Requests\SearchLocationRequest;
use App\Services\WeatherService;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Log;
use Throwable;

class WeatherController extends Controller
{
    public function __construct(private WeatherService $weatherService) {}

    public function show(LocationRequest $request): JsonResponse
    {
        try {
            $data = $request->validated();

            return response()->json([
                'message' => 'Berhasil mengambil data cuaca',
                'data' => $this->weatherService->getWeather($data['lat'], $data['lon'], $data['name']),
            ]);
        } catch (OpenMeteoUnavailable $e) {
            return response()->json(['message' => 'Data cuaca belum tersedia'], 503);
        } catch (Throwable $e) {
            return $this->errorResponse($e, 'mengambil data cuaca');
        }
    }

    public function refresh(LocationRequest $request): JsonResponse
    {
        try {
            $data = $request->validated();

            return response()->json([
                'message' => 'Proses refresh selesai',
                'data' => $this->weatherService->refreshWeather($data['lat'], $data['lon'], $data['name']),
            ]);
        } catch (OpenMeteoUnavailable $e) {
            return response()->json(['message' => 'Data cuaca belum tersedia'], 503);
        } catch (Throwable $e) {
            return $this->errorResponse($e, 'memperbarui data cuaca');
        }
    }

    public function search(SearchLocationRequest $request): JsonResponse
    {
        try {
            return response()->json([
                'message' => 'Berhasil mencari lokasi',
                'data' => $this->weatherService->searchLocations($request->validated()['q']),
            ]);
        } catch (OpenMeteoUnavailable $e) {
            return response()->json(['message' => 'Pencarian lokasi sedang tidak tersedia'], 503);
        } catch (Throwable $e) {
            return $this->errorResponse($e, 'mencari lokasi');
        }
    }

    private function errorResponse(Throwable $e, string $action): JsonResponse
    {
        Log::error("Gagal {$action}", [
            'error' => $e->getMessage(),
            'file' => $e->getFile(),
            'line' => $e->getLine(),
        ]);

        $body = ['message' => "Gagal {$action}"];

        if (config('app.debug')) {
            $body['error'] = $e->getMessage();
            $body['location'] = $e->getFile() . ':' . $e->getLine();
        }

        return response()->json($body, 500);
    }
}
