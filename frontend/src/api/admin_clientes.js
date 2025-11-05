import { API_URL } from "./config";
import { useNavigate } from "react-router-dom";
import { fetchConToken } from "./token";

export async function obtenerClientes() {
  const response = await fetchConToken("/admin/clientes");
  if (!response.ok) {
    throw new Error("Error al obtener los clientes");
  }
  return await response.json();
}

export async function crearCliente(clienteData) {
  const response = await fetchConToken("admin/clientes/crear", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(clienteData),
  });

  if (!response.ok) {
    throw new Error("Error al crear cliente");
  }

  return await response.json();
}
