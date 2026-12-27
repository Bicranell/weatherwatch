// Kode cuaca WMO dari Open-Meteo
export function formatCondition(code) {
  if (code === 0) return "Cerah";
  if (code <= 2) return "Berawan sebagian";
  if (code === 3) return "Mendung";
  if (code <= 48) return "Berkabut";
  if (code <= 67) return "Hujan";
  if (code <= 77) return "Salju";
  if (code <= 86) return "Hujan lebat sesaat";
  return "Badai petir";
}

export const formatDay = (date) =>
  new Date(`${date}T00:00`).toLocaleDateString("id-ID", {
    weekday: "short",
    day: "numeric",
  });

export const formatDateTime = (value) =>
  new Date(value).toLocaleString("id-ID");
