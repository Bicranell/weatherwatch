import { getNotifications } from "../api/subscriptionApi";
import AsyncView from "../components/AsyncView";
import { useAsync } from "../hooks/useAsync";
import { formatDateTime } from "../utils/format";

export default function NotificationPage({ userId }) {
  const { loading, data, error, reload } = useAsync(
    () => getNotifications(userId),
    [userId],
  );

  return (
    <AsyncView loading={loading} error={error} onRetry={reload}>
      {data && (
        <div className="space-y-2">
          <h1 className="text-xl font-bold">Notifikasi</h1>
          {data.length === 0 && <p>Belum ada notifikasi.</p>}
          {data.map((item) => (
            <div key={item.id} className="rounded-lg border bg-white p-3">
              <p>{item.message}</p>
              <p className="text-xs text-stone-500">
                {formatDateTime(item.created_at)}
              </p>
            </div>
          ))}
        </div>
      )}
    </AsyncView>
  );
}
