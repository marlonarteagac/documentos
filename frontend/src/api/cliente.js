export async function obtenerClientes() {
  const response = await fetch("http://127.0.0.1:5000/clientes");
  if (!response.ok) {
    throw new Error("Error al obtener clientes");
  }
  return await response.json();
}
