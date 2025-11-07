import { Link } from "react-router-dom";

export default function ArticleCard({ articulo, onDelete, user }) {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <img
        src={articulo.imagen || "https://via.placeholder.com/150"}
        alt={articulo.nombre}
        className="w-full h-40 object-cover rounded-md"
      />
      <h3 className="mt-3 text-lg font-semibold">{articulo.nombre}</h3>
      <p className="text-gray-600 text-sm line-clamp-2">{articulo.descripcion}</p>
      <p className="font-medium text-indigo-600 mt-2">${articulo.precio}</p>
      <div className="flex justify-between mt-3">
        <Link to={`/detalle/${articulo.id}`} className="text-sm text-indigo-500 hover:underline">
          Ver detalle
        </Link>
        {user?.uid === articulo.creadoPor && (
          <div className="flex gap-2">
            <Link to={`/editar/${articulo.id}`} className="text-sm text-yellow-600 hover:underline">
              Editar
            </Link>
            <button onClick={() => onDelete(articulo.id)} className="text-sm text-red-600 hover:underline">
              Eliminar
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
