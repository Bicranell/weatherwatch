import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import { USER_ID } from "./config";
import NotificationPage from "./pages/NotificationPage";
import SavedPage from "./pages/SavedPage";
import WeatherPage from "./pages/WeatherPage";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-3xl p-4">
        <Routes>
          <Route path="/" element={<WeatherPage />} />
          <Route path="/saved" element={<SavedPage />} />
          <Route
            path="/notifications"
            element={<NotificationPage userId={USER_ID} />}
          />
          <Route path="*" element={<p>Halaman tidak ditemukan.</p>} />
        </Routes>
      </main>
    </>
  );
}
