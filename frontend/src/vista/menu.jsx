import { Link, useNavigate } from "react-router-dom";
import * as alertas from "../api/alertas";

function Menu() {
  const navigate = useNavigate();
  const rol = localStorage.getItem("rol"); // <- Obtenemos el rol almacenado

  //boton cerrar sesión con alertas personalizada
  const handleLogout = async ()  => {
    const confirmLogout = await alertas.confirmarAccion(
      "¿Realmente quieres cerrar sesión?"
    );
    if (!confirmLogout) return;
      localStorage.clear(); // Limpia sesión
      navigate("/"); // Redirige al login
    
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark ">
      <div className="container-fluid">
        <div className="collapse navbar-collapse">
          {/* Menú izquierdo */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {/* Siempre visible */}
            {/* Solo visible si es usuario */}
            {rol === "usuario" && (
              <li className="nav-item">
                <Link className="nav-link" to="/clientes">
                  Clientes
                </Link>
              </li>
            )}

            {/* Solo visible si es admin */}
            {rol === "admin" && (
              <li className="nav-item">
                <Link className="nav-link" to="/admin/clientes">
                  Administrar
                </Link>
              </li>
              
            )}
            {rol === "admin" && (
              <li className="nav-item">
                <Link className="nav-link" to="/admin/revisar/documentos">
                  Notificaciones
                </Link>
              </li>
              
            )}
          </ul>

          {/* Botón alineado a la derecha */}
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <button className="btn btn-danger" onClick={handleLogout}>
                Cerrar Sesión
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Menu;
