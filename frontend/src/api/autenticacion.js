export function getToken() {
  return localStorage.getItem("token");
}

export function getUserRole() {
  return localStorage.getItem("rol");
}

export function isAuthenticated() {
  return !!getToken();
}

export function logout() {
  localStorage.clear();
  window.location.href = "/";
}
