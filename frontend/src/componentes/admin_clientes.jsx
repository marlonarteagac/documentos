import { useEffect, useState } from "react";
import { obtenerClientes } from "../api/admin_clientes";
import { useNavigate } from "react-router-dom";
import { Fragment } from "react";
import BotonVerPDF from "./boton_ver_pdf";
import { API_URL } from "../api/config";
import * as alertas from "../api/alertas"
function AdminClientes() {
  const [clientes, setClientes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [clienteActivo, setClienteActivo] = useState(null);

  const navigate = useNavigate(); //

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
    navigate("/admin/clientes/crear");
  };

  const handleEditar = (cliente) => {
    navigate(`/admin/clientes/editar/${cliente.id}`);
  };

  const handleEliminar = async (clienteId) => {
    if (! await alertas.confirmarAccion("¿Estás seguro de eliminar este cliente?")) return;

    try {
      const response = await fetch(`${API_URL}/admin/clientes/${clienteId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const errorData = await response.json();
        alert(`Error al eliminar: ${errorData.message || "Error desconocido"}`);
        return;
      }

      alertas.mostrarExito("Cliente eliminado exitosamente");

      // 🔹 Actualiza la lista sin recargar
      setClientes((prevClientes) =>
        prevClientes.filter((c) => c.id !== clienteId)
      );
    } catch (error) {
      console.error("Error al eliminar cliente:", error);
      alert("Error de conexión con el servidor");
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
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {clientes.map((cliente) => (
            <Fragment key={cliente.id}>
              <tr>
                <td>
                  {cliente.nombre} {cliente.apellido}
                </td>
                <td>{cliente.cargo}</td>
                <td>{cliente.area}</td>
                <td>{cliente.correo}</td>
                <td>{cliente.telefono}</td>

                <td>
                  <button
                    className="btn btn-sm btn-outline-primary"
                    onClick={() => toggleDocumentos(cliente.id)}
                  >
                    {clienteActivo === cliente.id ? "Ocultar" : "Ver"}{" "}
                    Documentos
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
                            <th>Documento</th>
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
                              <td>
                                {doc.archivo_pdf ? (
                                  <BotonVerPDF
                                    archivo_pdf={doc.archivo_pdf}
                                    clienteId={cliente.id}
                                  />
                                ) : (
                                  <span className="text-muted">Sin PDF</span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    ) : (
                      <p className="text-muted m-0">
                        Sin documentos registrados
                      </p>
                    )}
                  </td>
                </tr>
              )}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminClientes;
