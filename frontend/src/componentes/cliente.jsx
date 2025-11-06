import { useEffect, useState, Fragment } from "react";
import { obtenerClientes } from "../api/cliente";
import BotonVerPDF from "./boton_ver_pdf";

function Clientes() {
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

  return (
    <div className="container mt-4">
      <h2 className="mb-4 fw-bold">Lista de Clientes</h2>

      <table className="table table-bordered align-middle shadow-sm">
        <thead className="table-dark text-center">
          <tr>
            <th>Nombre</th>
            <th>Cargo</th>
            <th>Área</th>
            <th>Correo</th>
            <th>Teléfono</th>
            <th>Documentos</th>
          </tr>
        </thead>

        <tbody>
          {clientes.map((cliente) => (
            <Fragment key={cliente.id}>
              <tr>
                <td>{cliente.nombre} {cliente.apellido}</td>
                <td>{cliente.cargo}</td>
                <td>{cliente.area}</td>
                <td>{cliente.correo}</td>
                <td>{cliente.telefono}</td>

                <td className="text-center">
                  <button
                    className="btn btn-sm btn-primary"
                    onClick={() => toggleDocumentos(cliente.id)}
                  >
                    {clienteActivo === cliente.id ? "Ocultar" : "Ver"} Documentos
                  </button>
                </td>
              </tr>

              {clienteActivo === cliente.id && (
                <tr className="bg-light">
                  <td colSpan="6">
                    {cliente.documentos && cliente.documentos.length > 0 ? (
                      <table className="table table-bordered align-middle mt-3">
                        <thead className="table-dark">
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
                              <td className="text-center">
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
                      <p className="text-muted m-0 text-center">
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

export default Clientes;
