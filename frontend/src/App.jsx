import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Menu from "./vista/menu";
import Inicio from "./componentes/inicio";
import Cliente from "./componentes/cliente";
import AdminClientes from "./componentes/admin_clientes";
import FormularioCrearCliente from "./componentes/crear_cliente_documento";

function App() {
  return (
    <Router>
      <Menu />
      <div className="p-4">
        <Routes>
          <Route path="/" element={<Inicio/>} />
          <Route path="/clientes" element={<Cliente/>} />
          <Route path="/documentos" element={<p>Aquí irá Documentos 📄</p>} />
          <Route path="/admin/clientes" element={<AdminClientes/>} />
          <Route path="/admin/clientes/crear" element={<FormularioCrearCliente/>} />
           <Route path="/admin/clientes/editar/:id" element={<FormularioCrearCliente />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
