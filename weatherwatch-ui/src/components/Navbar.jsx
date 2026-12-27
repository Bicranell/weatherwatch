import { NavLink } from "react-router-dom";

const linkClass = ({ isActive }) =>
  `text-sm font-semibold ${isActive ? "text-sky-800 underline" : "text-stone-500 hover:text-sky-800"}`;

export default function Navbar() {
  return (
    <header className="sticky top-0 border-b border-stone-200 bg-white">
      <div className="mx-auto flex min-h-16 max-w-3xl flex-wrap items-center justify-between gap-2 px-4">
        <NavLink to="/" className="text-xl font-bold">
          WeatherWatch
        </NavLink>
        <nav className="flex items-center gap-4">
          <NavLink to="/" end className={linkClass}>
            Cuaca
          </NavLink>
          <NavLink to="/saved" className={linkClass}>
            Favorit
          </NavLink>
          <NavLink to="/notifications" className={linkClass}>
            Notifikasi
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
