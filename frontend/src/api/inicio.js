
const API_URL = "http://127.0.0.1:5000";

export async function obtenerInicio() {
  const res = await fetch(`${API_URL}/`);
  if (!res.ok) throw new Error("Error al obtener mensaje");
  return await res.json();
}
