import { Link, useNavigate } from "react-router-dom";

function Menu() {
  const navigate = useNavigate();

  const handleLogout = () => {
    const confirmLogout = window.confirm("¿Realmente quieres cerrar sesión?");
    if (confirmLogout) {
      // Aquí puedes limpiar cualquier estado de sesión si más adelante lo agregas
      navigate("/"); // Redirige al login
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark ">
      <div className="container-fluid">
        <div className="collapse navbar-collapse">
          {/* Menú izquierdo */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/clientes">Clientes</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/admin/clientes">Administrar</Link>
            </li>
          </ul>

          {/* Botón alineado a la derecha */}
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <button className="btn btn-primary" onClick={handleLogout}>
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
