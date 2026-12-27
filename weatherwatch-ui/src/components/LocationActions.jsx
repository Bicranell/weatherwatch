import { useState } from "react";
import { addSaved } from "../api/subscriptionApi";
import { USER_ID } from "../config";

export default function LocationActions({ weather, location }) {
  const [message, setMessage] = useState("");

  async function save(resource, body, success) {
    try {
      await addSaved(resource, USER_ID, body);
      setMessage(success);
    } catch (error) {
      setMessage(error.message);
    }
  }

  const base = { location_key: weather.location_key, name: weather.name };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        className="rounded-lg border bg-white px-4 py-2"
        onClick={() =>
          save(
            "favorites",
            { ...base, latitude: location.lat, longitude: location.lon },
            "Disimpan ke favorit",
          )
        }
      >
        Simpan favorit
      </button>
      <button
        type="button"
        className="rounded-lg bg-sky-800 px-4 py-2 text-white"
        onClick={() => save("subscriptions", base, "Berlangganan notifikasi")}
      >
        Berlangganan
      </button>
      <span className="text-sm">{message}</span>
    </div>
  );
}
