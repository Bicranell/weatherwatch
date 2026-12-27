import { request } from "./http";

const BASE_URL =
  import.meta.env.VITE_SUBSCRIPTION_URL || "http://localhost:3001";

export const getNotifications = (userId) =>
  request(BASE_URL, `/notifications/${userId}`).then((res) => res.data);

// resource: "favorites" atau "subscriptions"
export const getSaved = (resource, userId) =>
  request(BASE_URL, `/${resource}/${userId}`).then((res) => res.data);
export const addSaved = (resource, userId, body) =>
  request(BASE_URL, `/${resource}/${userId}`, { method: "POST", body });
export const removeSaved = (resource, userId, id) =>
  request(BASE_URL, `/${resource}/${userId}/${id}`, { method: "DELETE" });
