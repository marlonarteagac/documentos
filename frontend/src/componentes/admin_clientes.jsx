import { useEffect, useState } from "react";
import { obtenerClientes } from "../api/admin_clientes";

function AdminClientes() {
  const [clientes, setClientes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [clienteActivo, setClienteActivo] = useState(null);

  useEffect(() => {
    obtenerClientes()
      .then((data) => {
        setClientes(data);
        setCargando(false);
      })
      .catch((err) => {
        console.error("Error:", err);
        setError("No se pudo cargar la lista de clientes");
        setCargando(false);
      });
  }, []);

  if (cargando) return <p>Cargando clientes...</p>;
  if (error) return <p>{error}</p>;

  const toggleDocumentos = (id) => {
    setClienteActivo(clienteActivo === id ? null : id);
  };

  const handleCrear = () => {
    // Aquí mostrarías un formulario modal o navegarías a /admin/clientes/crear
    alert("Crear nuevo cliente (a implementar)");
  };

  const handleEditar = (cliente) => {
    // Aquí puedes navegar o abrir un modal con los datos de `cliente`
    alert(`Editar cliente: ${cliente.nombre} (a implementar)`);
  };

  const handleEliminar = (clienteId) => {
    if (window.confirm("¿Estás seguro de eliminar este cliente?")) {
      // Aquí haces la petición DELETE al backend
      alert(`Eliminar cliente con ID: ${clienteId} (a implementar)`);
    }
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Lista de Clientes</h2>
        <button className="btn btn-success" onClick={handleCrear}>
          Crear Cliente
        </button>
      </div>

      <table className="table table-hover table-bordered align-middle">
        <thead className="table-dark">
          <tr>
            <th>Nombre</th>
            <th>Cargo</th>
            <th>Área</th>
            <th>Correo</th>
            <th>Teléfono</th>
            <th>Documentos</th>
            <th>Acciones</th> {/* Nueva columna */}
          </tr>
        </thead>
        <tbody>
          {clientes.map((cliente) => (
            <>
              <tr key={cliente.id}>
                <td>{cliente.nombre} {cliente.apellido}</td>
                <td>{cliente.cargo}</td>
                <td>{cliente.area}</td>
                <td>{cliente.correo}</td>
                <td>{cliente.telefono}</td>
                <td>
                  <button
                    className="btn btn-sm btn-outline-primary"
                    onClick={() => toggleDocumentos(cliente.id)}
                  >
                    {clienteActivo === cliente.id ? "Ocultar" : "Ver"} Documentos
                  </button>
                </td>
                <td>
                  <button
                    className="btn btn-sm btn-warning me-2"
                    onClick={() => handleEditar(cliente)}
                  >
                    Editar
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleEliminar(cliente.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>

              {clienteActivo === cliente.id && (
                <tr>
                  <td colSpan="7">
                    {cliente.documentos.length > 0 ? (
                      <table className="table table-sm table-striped mb-0">
                        <thead>
                          <tr>
                            <th>Tipo</th>
                            <th>Número</th>
                            <th>Entidad</th>
                            <th>Expedición</th>
                            <th>Vigencia</th>
                          </tr>
                        </thead>
                        <tbody>
                          {cliente.documentos.map((doc) => (
                            <tr key={doc.id}>
                              <td>{doc.tipo}</td>
                              <td>{doc.numero}</td>
                              <td>{doc.entidad}</td>
                              <td>{doc.fecha_expedicion}</td>
                              <td>{doc.fecha_vigencia}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    ) : (
                      <p className="text-muted m-0">Sin documentos registrados</p>
                    )}
                  </td>
                </tr>
              )}
            </>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminClientes;
