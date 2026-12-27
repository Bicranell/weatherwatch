import { Link } from "react-router-dom";
import { getSaved, removeSaved } from "../api/subscriptionApi";
import { USER_ID } from "../config";
import AsyncView from "../components/AsyncView";
import { useAsync } from "../hooks/useAsync";

function SavedList({ title, resource }) {
  const { loading, data, error, reload } = useAsync(
    () => getSaved(resource, USER_ID),
    [resource, USER_ID],
  );

  async function remove(id) {
    try {
      await removeSaved(resource, USER_ID, id);
    } finally {
      reload();
    }
  }

  return (
    <section className="space-y-2">
      <h2 className="text-lg font-bold">{title}</h2>
      <AsyncView loading={loading} error={error} onRetry={reload}>
        {data?.length === 0 && <p>Belum ada data.</p>}
        {data?.map((item) => (
          <div
            key={item.id}
            className="flex justify-between rounded-lg border bg-white p-3"
          >
            {item.latitude === undefined ? (
              <span>{item.name}</span>
            ) : (
              <Link
                className="underline"
                to="/"
                state={{
                  lat: item.latitude,
                  lon: item.longitude,
                  name: item.name,
                }}
              >
                {item.name}
              </Link>
            )}
            <button
              type="button"
              className="text-rose-700"
              onClick={() => remove(item.id)}
            >
              Hapus
            </button>
          </div>
        ))}
      </AsyncView>
    </section>
  );
}

export default function SavedPage() {
  return (
    <div className="space-y-6">
      <SavedList title="Lokasi favorit" resource="favorites" />
      <SavedList title="Langganan notifikasi" resource="subscriptions" />
    </div>
  );
}
