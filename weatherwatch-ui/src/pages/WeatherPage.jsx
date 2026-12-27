import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import LocationActions from "../components/LocationActions";
import { getWeather, refreshWeather, searchLocations } from "../api/weatherApi";
import { formatCondition, formatDateTime, formatDay } from "../utils/format";

const PADANG = { lat: -0.95, lon: 100.35, name: "Padang" };

export default function WeatherPage() {
  const [location, setLocation] = useState(useLocation().state ?? PADANG);
  const [weather, setWeather] = useState(null);
  const [stale, setStale] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    getWeather(location)
      .then((data) => active && setWeather(data))
      .catch((e) => active && setError(e.message));
    return () => {
      active = false;
    };
  }, [location]);

  async function search(event) {
    event.preventDefault();
    setError("");
    try {
      const found = await searchLocations(query);
      setResults(found);
      if (!found.length) setError("Lokasi tidak ditemukan");
    } catch (e) {
      setError(e.message);
    }
  }

  function choose(item) {
    setResults([]);
    setError("");
    setStale(false);
    setWeather(null);
    setLocation({ lat: item.latitude, lon: item.longitude, name: item.name });
  }

  async function refresh() {
    setLoading(true);
    setError("");
    try {
      const data = await refreshWeather(location);
      setWeather(data.weather);
      setStale(data.stale);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  const current = weather?.data.current;
  const daily = weather?.data.daily;

  return (
    <div className="space-y-4">
      <form onSubmit={search} className="flex gap-2">
        <input
          className="flex-1 rounded border bg-white px-3 py-2"
          placeholder="Cari kota atau lokasi..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          minLength={2}
          required
        />
        <button className="rounded bg-slate-800 px-4 text-white">Cari</button>
      </form>

      {results.map((item) => (
        <button
          key={item.id}
          onClick={() => choose(item)}
          className="block w-full rounded border bg-white p-2 text-left"
        >
          {item.name}, {item.admin1}, {item.country}
        </button>
      ))}

      {error && <p className="text-red-700">{error}</p>}
      {!weather && !error && <p>Memuat cuaca...</p>}

      {weather && (
        <>
          <section className="rounded-lg bg-slate-700 p-5 text-white">
            <p>{weather.name}</p>
            <p className="text-4xl font-bold">
              {Math.round(current.temperature_2m)}°C
            </p>
            <p>{formatCondition(current.weather_code)}</p>
            <p className="text-sm">
              Kelembapan {current.relative_humidity_2m}% • Angin{" "}
              {current.wind_speed_10m} km/j
              {daily.precipitation_probability_max &&
                ` • Hujan ${daily.precipitation_probability_max[0]}%`}
            </p>
            <p className="mt-2 text-xs">
              Diperbarui {formatDateTime(weather.fetched_at)}
            </p>
          </section>

          {stale && (
            <p className="rounded bg-amber-100 p-2">
              API cuaca sedang gagal. Menampilkan data terakhir.
            </p>
          )}

          <button
            onClick={refresh}
            disabled={loading}
            className="rounded border bg-white px-4 py-2"
          >
            {loading ? "Memperbarui..." : "Refresh"}
          </button>

          <LocationActions
            key={weather.location_key}
            weather={weather}
            location={location}
          />

          <h2 className="font-semibold">Prakiraan cuaca</h2>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {daily.time.map((day, i) => (
              <div key={day} className="rounded border bg-white p-2">
                <p className="text-sm">{formatDay(day)}</p>
                <p className="font-bold">
                  {Math.round(daily.temperature_2m_max[i])}°C
                </p>
                <p className="text-xs">
                  {formatCondition(daily.weather_code[i])}
                </p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
