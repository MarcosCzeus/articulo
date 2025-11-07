import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { obtenerArticulo } from "../services/articulosService";

export default function Detalle() {
  const { id } = useParams();
  const [articulo, setArticulo] = useState(null);

  useEffect(() => {
    obtenerArticulo(id).then(setArticulo);
  }, [id]);

  if (!articulo) return <p className="p-6">Cargando...</p>;

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white shadow p-6 rounded-md">
      <img
        src={articulo.imagen || "https://via.placeholder.com/400"}
        alt={articulo.nombre}
        className="w-full h-60 object-cover rounded-md"
      />
      <h2 className="text-2xl font-bold mt-4">{articulo.nombre}</h2>
      <p className="text-gray-600 mt-2">{articulo.descripcion}</p>
      <p className="text-lg font-semibold text-indigo-600 mt-4">${articulo.precio}</p>
      <Link
        to="/dashboard"
        className="inline-block mt-6 text-indigo-600 hover:underline"
      >
        ← Volver
      </Link>
    </div>
  );
}
