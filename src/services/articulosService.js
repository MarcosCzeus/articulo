import { collection, addDoc, getDocs, doc, getDoc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "./firebase";

// Crear artículo
export const crearArticulo = async (articulo) => {
  const docRef = await addDoc(collection(db, "articulos"), articulo);
  return docRef.id;
};

// Obtener todos los artículos
export const obtenerArticulos = async () => {
  const snapshot = await getDocs(collection(db, "articulos"));
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

// ✅ Obtener UN artículo por ID
export const obtenerArticulo = async (id) => {
  const docRef = doc(db, "articulos", id);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() };
  } else {
    throw new Error("Artículo no encontrado");
  }
};

// Actualizar artículo
export const actualizarArticulo = async (id, data) => {
  const docRef = doc(db, "articulos", id);
  await updateDoc(docRef, data);
};

// Eliminar artículo
export const eliminarArticulo = async (id) => {
  const docRef = doc(db, "articulos", id);
  await deleteDoc(docRef);
};
