import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import ArticleForm from "../components/ArticleForm";
import { obtenerArticulo, actualizarArticulo } from "../services/articulosService";

export default function Editar() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [articulo, setArticulo] = useState(null);

  useEffect(() => {
    obtenerArticulo(id).then(setArticulo);
  }, [id]);

  const handleSubmit = async (data, file) => {
    await actualizarArticulo(id, data, file);
    navigate("/dashboard");
  };

  if (!articulo) return <p className="p-6">Cargando...</p>;

  return (
    <div className="max-w-md mx-auto mt-10 bg-white shadow p-6 rounded-md">
      <h2 className="text-xl font-semibold mb-4">Editar artículo</h2>
      <ArticleForm onSubmit={handleSubmit} initialData={articulo} />
    </div>
  );
}
