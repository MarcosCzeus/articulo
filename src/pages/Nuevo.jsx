import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { crearArticulo } from "../services/articulosService";
import { auth } from "../services/firebase";

export default function Nuevo() {
  const navigate = useNavigate();
  const [nombre, setNombre] = useState("");
  const [nombre2, setNombre2] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [precio, setPrecio] = useState("");
  const [imagenUrl, setImagenUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = auth.currentUser;

    if (!user) {
      alert("Debes iniciar sesión.");
      return;
    }

    const nuevoArticulo = {
      nombre,
      nombre2,
      descripcion,
      precio: parseFloat(precio),
      imagen: imagenUrl, // ✅ usa URL pública
      creadoPor: user.uid,
    };

    await crearArticulo(nuevoArticulo);
    navigate("/dashboard");
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow mt-8">
      <h1 className="text-xl font-bold mb-4 text-center">Nuevo Artículo</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Nombre"
          className="w-full border rounded px-3 py-2"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Nombre-2"
          className="w-full border rounded px-3 py-2"
          value={nombre2}
          onChange={(e) => setNombre2(e.target.value)}
          required
        />
        <textarea
          placeholder="Descripción"
          className="w-full border rounded px-3 py-2"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Precio"
          className="w-full border rounded px-3 py-2"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="URL de la imagen pública"
          className="w-full border rounded px-3 py-2"
          value={imagenUrl}
          onChange={(e) => setImagenUrl(e.target.value)}
          required
        />
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-500"
        >
          Guardar
        </button>
      </form>
    </div>
  );
}
