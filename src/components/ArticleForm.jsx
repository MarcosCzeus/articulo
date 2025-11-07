    import { useState } from "react";

export default function ArticleForm({ onSubmit, initialData }) {
  const [formData, setFormData] = useState({
    nombre: initialData?.nombre || "",
    descripcion: initialData?.descripcion || "",
    precio: initialData?.precio || "",
    imagen: initialData?.imagen || "",
  });
  const [file, setFile] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData, file);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        name="nombre"
        value={formData.nombre}
        onChange={handleChange}
        placeholder="Nombre"
        className="w-full border p-2 rounded-md"
        required
      />
      <textarea
        name="descripcion"
        value={formData.descripcion}
        onChange={handleChange}
        placeholder="Descripción"
        className="w-full border p-2 rounded-md"
        required
      />
      <input
        name="precio"
        type="number"
        value={formData.precio}
        onChange={handleChange}
        placeholder="Precio"
        className="w-full border p-2 rounded-md"
        required
      />
      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        className="w-full border p-2 rounded-md"
      />
      <input
        name="imagen"
        value={formData.imagen}
        onChange={handleChange}
        placeholder="URL de imagen (opcional)"
        className="w-full border p-2 rounded-md"
      />
      <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded-md">
        Guardar
      </button>
    </form>
  );
}
