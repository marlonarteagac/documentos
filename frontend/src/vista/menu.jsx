import { Link } from "react-router-dom";

function Menu() {
  return (
<nav className="navbar navbar-expand-lg navbar-dark bg-dark ">
  <div className="container-fluid">
    <Link className="navbar-brand" to="/">Mi App</Link>
    <div className="collapse navbar-collapse">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link" to="/">Inicio</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/clientes">Clientes</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/documentos">Documentos</Link>
        </li>
              <li className="nav-item">
          <Link className="nav-link" to="/admin/clientes">Administrar</Link>
        </li>
      </ul>
    </div>
  </div>
</nav>
  );

}

export default Menu;
