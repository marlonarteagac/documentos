import { useEffect, useState } from "react";
import { fetchConToken } from "../api/token";
import * as alertas from "../api/alertas";

function AdminNotificaciones() {
  const [documentos, setDocumentos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    async function cargarDocumentos() {
      const resp = await fetchConToken("/revisar/documento");
      const data = await resp.json();
      setDocumentos(data);
      setCargando(false);
    }
    cargarDocumentos();
  }, []);

  async function notificarTodos() {
    const confirmar = await alertas.confirmarAccion(
      "Se enviarán notificaciones a todos los clientes con documentos por vencer o vencidos."
    );
    if (!confirmar) return;

    setEnviando(true);

    try {
      const resp = await fetchConToken("/notificar/documentos", { method: "POST" });
      const data = await resp.json();

      alertas.mostrarExito(`Se enviaron ${data.total_enviados} notificaciones correctamente.`);
    } catch (error) {
      alertas.mostrarError("Ocurrió un error al enviar las notificaciones.");
    } finally {
      setEnviando(false);
    }
  }

  if (cargando) return <p>Cargando...</p>;

  return (
    <div className="container mt-4">
      {/* 🔹 Encabezado alineado igual que en AdminClientes */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Notificaciones de Documentos</h2>
        {documentos.length > 0 && (
          <button
            onClick={notificarTodos}
            className="btn btn-success"
            disabled={enviando}
          >
            {enviando ? "Enviando..." : "Notificar a todos"}
          </button>
        )}
      </div>

      {documentos.length === 0 ? (
        <p>No hay documentos por vencer</p>
      ) : (
        <table className="table table-striped align-middle">
          <thead className="table-dark">
            <tr>
              <th>Cliente</th>
              <th>Documento</th>
              <th>Vence</th>
              <th>Días restantes</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {documentos.map((doc) => (
              <tr key={doc.id}>
                <td>{doc.cliente.nombre}</td>
                <td>{doc.documento}</td>
                <td>{doc.vence}</td>
                <td>{doc.dias_restantes}</td>
                <td
                  className={
                    doc.estado === "vencido"
                      ? "text-danger fw-bold"
                      : "text-warning fw-bold"
                  }
                >
                  {doc.estado.toUpperCase()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminNotificaciones;
