import { API_URL } from "./config";
export async function fetchConToken(url, options = {}) {
  const token = localStorage.getItem("token");

  const headers = {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }), // 👈 agrega el JWT si existe
    ...options.headers,
  };

  const response = await fetch(`${API_URL}${url}`, {
    ...options,
    headers,
  });

  // Si el token no es válido o expiró → forzar logout
  if (response.status === 401) {
    console.warn("Token inválido o expirado. Redirigiendo al login...");
    localStorage.clear();
    window.location.href = "/";
    return;
  }

  return response;
}
