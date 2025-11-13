// App.jsx
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";
import Menu from "./vista/menu";
import Inicio from "./componentes/inicio";
import Cliente from "./componentes/cliente";
import AdminClientes from "./componentes/admin_clientes";
import FormularioCrearCliente from "./componentes/crear_cliente_documento";
import Login from "./componentes/login";
import AdminNotificaciones from "./componentes/admin_notificaciones";
import RutaPrivada from "./componentes/ruta_privada";

function App() {
  return (
    <Router>
      <MainApp />
    </Router>
  );
}

function MainApp() {
  const location = useLocation();

  // Ocultar el menú en la página de login
  const hideMenu = location.pathname === "/";

  return (
    <>
      {!hideMenu && <Menu />}

      <div className="p-4">
        <Routes>
          <Route path="/" element={<Login />} />{" "}
          {/* Login es la ruta principal */}
          {/* Rutas protegidas sin auth real por ahora */}
          <Route path="/inicio" element={<Inicio />} />
          <Route
            path="/clientes"
            element={
              <RutaPrivada roles={["admin", "usuario"]}>
                <Cliente />
              </RutaPrivada>
            }
          />
          <Route
            path="/admin/revisar/documentos"
            element={
              <RutaPrivada roles={["admin"]}>
                <AdminNotificaciones />
              </RutaPrivada>
            }
          />
          <Route
            path="/admin/clientes"
            element={
              <RutaPrivada roles={["admin", "usuario"]}>
                <AdminClientes />
              </RutaPrivada>
            }
          />
          <Route
            path="/admin/clientes/crear"
            element={<FormularioCrearCliente />}
          />
          <Route
            path="/admin/clientes/editar/:id"
            element={<FormularioCrearCliente />}
          />
          {/* Si no coincide ninguna ruta, redirige a login */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
