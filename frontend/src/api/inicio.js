import { API_URL } from "./config";

export async function obtenerInicio() {
  const res = await fetch(`${API_URL}/`);
  if (!res.ok) throw new Error("Error al obtener mensaje");
  return await res.json();
}
