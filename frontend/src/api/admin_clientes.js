import { API_URL } from "./config";

export async function obtenerClientes() {
  const response = await fetch(`${API_URL}/admin/clientes`);
  if (!response.ok) {
    throw new Error("Error al obtener los clientes");
  }
  return await response.json();
}
