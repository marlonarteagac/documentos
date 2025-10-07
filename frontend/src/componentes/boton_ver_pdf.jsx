import { useState } from "react";
import { API_URL } from "../api/config";
import { Modal, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

function BotonYVisorPDF({ archivo_pdf }) {
  const [mostrarVisor, setMostrarVisor] = useState(false);
  const [pdfUrl, setPdfUrl] = useState(null);

  const handleVerPDF = () => {
    if (!archivo_pdf) {
      alert("Este cliente no tiene un PDF asociado");
      return;
    }

    setPdfUrl(`${API_URL}/admin/cargas/${archivo_pdf}`);
    setMostrarVisor(true);
  };

  const handleCerrar = () => {
    setMostrarVisor(false);
    setPdfUrl(null);
  };

  return (
    <>
      <button
        type="button"
        className="btn btn-outline-primary btn-sm"
        onClick={handleVerPDF}
      >
        Ver documento
      </button>

      <Modal
        show={mostrarVisor}
        onHide={handleCerrar}
        size="xl"
        centered
        backdrop="static"
      >
        <Modal.Header closeButton>
          <Modal.Title>📄 Visualizador de Documento PDF</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ height: "80vh" }}>
          {pdfUrl ? (
            <iframe
              src={pdfUrl}
              title="Visor PDF"
              width="100%"
              height="100%"
              style={{
                border: "none",
                borderRadius: "8px",
                boxShadow: "0 0 10px rgba(0,0,0,0.1)",
              }}
            ></iframe>
          ) : (
            <p>No hay PDF para mostrar</p>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCerrar}>
            Cerrar
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default BotonYVisorPDF;
