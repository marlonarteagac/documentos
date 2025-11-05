
import { Navigate } from "react-router-dom";
import { getToken, getUserRole } from "../api/autenticacion";

function RutaPrivada({ children, roles }) {
  const token = getToken();
  const rol = getUserRole();

  // Si no hay token → volver al login
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // Si tiene roles definidos → validar que esté permitido
  if (roles && !roles.includes(rol)) {
    return <Navigate to="/no-autorizado" replace />;
  }

  // Si todo ok → mostrar contenido
  return children;
}

export default RutaPrivada;
