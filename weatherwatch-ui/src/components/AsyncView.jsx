// Menampilkan status memuat atau error, isi halaman hanya kalau data siap
export default function AsyncView({ loading, error, onRetry, children }) {
  if (loading)
    return <p className="py-10 text-center text-stone-600">Memuat...</p>;

  if (error) {
    return (
      <div className="rounded-lg border border-rose-200 bg-rose-50 p-6 text-center">
        <p className="text-rose-800">{error.message}</p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-3 rounded-lg bg-rose-700 px-4 py-2 text-white"
        >
          Coba lagi
        </button>
      </div>
    );
  }

  return children;
}
