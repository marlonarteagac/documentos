import React from "react";
import { Toast, ToastContainer } from "react-bootstrap";

function ToastMensaje({ show, onClose, mensaje, tipo }) {
  const bgColor = tipo === "error" ? "danger" : "success"; // Colores bootstrap

  return (
    <ToastContainer position="bottom-center" className="p-3">
      <Toast onClose={onClose} show={show} bg={bgColor} delay={4000} autohide>
        <Toast.Header closeButton={false}>
          <strong className="me-auto">
            {tipo === "error" ? "Error" : "Éxito"}
          </strong>
        </Toast.Header>
        <Toast.Body className="text-white">{mensaje}</Toast.Body>
      </Toast>
    </ToastContainer>
  );
}

export default ToastMensaje;
