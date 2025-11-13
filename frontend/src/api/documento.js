import { API_URL } from "./config";

export async function revisarDocumentos(token) {
  const response = await fetch(`${API_URL}/revisar/documento`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Error: ${response.status}`);
  }

  return await response.json();
}
