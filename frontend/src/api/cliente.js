
import { fetchConToken } from "./token";

export async function obtenerClientes() {
  try {
    const response = await fetchConToken("/clientes");
    if (!response.ok) {
      throw new Error("Error al obtener clientes");
    }

    return await response.json();
  } catch (error) {
    console.error("Error:", error);
    throw error;
  }
}

