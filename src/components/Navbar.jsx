import { Link } from "react-router-dom";

export default function Navbar({ onLogout }) {
  return (
    <nav className="bg-indigo-600 text-white px-4 py-3 flex justify-between items-center">
      <Link to="/dashboard" className="text-xl font-semibold">
        MiniStore
      </Link>
      <div className="space-x-4">
        <Link to="/nuevo" className="bg-white text-indigo-600 px-3 py-1 rounded-md font-medium hover:bg-indigo-100">
          + Nuevo
        </Link>
        <button
          onClick={onLogout}
          className="bg-red-500 px-3 py-1 rounded-md font-medium hover:bg-red-600"
        >
          Cerrar sesión
        </button>
      </div>
    </nav>
  );
}
