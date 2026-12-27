import { request } from "./http";

const BASE_URL = import.meta.env.VITE_WEATHER_URL || "http://localhost:3001";

export const searchLocations = (q) =>
  request(BASE_URL, `/api/locations?q=${encodeURIComponent(q)}`).then(
    (res) => res.data,
  );

export const getWeather = ({ lat, lon, name }) =>
  request(
    BASE_URL,
    `/api/weather?${new URLSearchParams({ lat, lon, name })}`,
  ).then((res) => res.data);

export const refreshWeather = (location) =>
  request(BASE_URL, "/api/weather/refresh", {
    method: "POST",
    body: location,
  }).then((res) => res.data);
