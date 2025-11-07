import { useEffect, useState } from "react";
import { auth } from "../services/firebase";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { obtenerArticulos, eliminarArticulo } from "../services/articulosService";

export default function Dashboard() {
  const [articulos, setArticulos] = useState([]);
  const navigate = useNavigate();

  // 🔹 Cargar artículos
  useEffect(() => {
    const cargarArticulos = async () => {
      const data = await obtenerArticulos();
      setArticulos(data);
    };
    cargarArticulos();
  }, []);

  // 🔹 Cerrar sesión
  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  // 🔹 Eliminar artículo
  const handleEliminar = async (id) => {
    const confirmar = confirm("¿Seguro que deseas eliminar este artículo?");
    if (!confirmar) return;

    try {
      await eliminarArticulo(id);
      setArticulos((prev) => prev.filter((art) => art.id !== id));
    } catch (error) {
      console.error("Error al eliminar:", error);
      alert("No se pudo eliminar el artículo. Verifica tus permisos.");
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">MiniStore 🛍️</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600"
        >
          Cerrar sesión
        </button>
      </div>

      {/* Botón agregar nuevo artículo */}
      <div className="mb-6">
        <button
          onClick={() => navigate("/nuevo")}
          className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-500"
        >
          ➕ Agregar artículo
        </button>
      </div>

      {/* Lista de artículos */}
      {articulos.length === 0 ? (
        <p className="text-center text-gray-600">No hay artículos todavía 😅</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {articulos.map((articulo) => (
            <div
              key={articulo.id}
              className="border rounded-xl shadow p-4 bg-white hover:shadow-lg transition"
            >
              <img
                src={articulo.imagen}
                alt={articulo.nombre}
                className="w-full h-48 object-cover rounded-lg mb-3"
              />
              <h2 className="text-lg font-semibold">{articulo.nombre}</h2>
              <p className="text-gray-600 text-sm">{articulo.nombre2}</p>
              <p className="text-gray-600 text-sm">{articulo.descripcion}</p>
              <p className="text-indigo-600 font-bold mt-2">${articulo.precio}</p>

              {/* Botones de acción */}
              <div className="flex justify-between mt-4">
                <button
                  onClick={() => navigate(`/editar/${articulo.id}`)}
                  className="bg-green-400 text-white px-3 py-1 rounded-md hover:bg-green-500"
                >
                  Editar
                </button>
                <button
                  onClick={() => handleEliminar(articulo.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600"
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
