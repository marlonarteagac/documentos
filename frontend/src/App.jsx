import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Menu from "./vista/menu";
import Inicio from "./componentes/inicio";
import Cliente from "./componentes/cliente";

function App() {
  return (
    <Router>
      <Menu />
      <div className="p-4">
        <Routes>
          <Route path="/" element={<Inicio/>} />
          <Route path="/clientes" element={<Cliente/>} />
          <Route path="/documentos" element={<p>Aquí irá Documentos 📄</p>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
