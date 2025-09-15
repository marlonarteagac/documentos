// src/components/MensajeInicio.jsx
import { useEffect, useState } from "react";
import { obtenerInicio } from "../api/inicio";

function MensajeInicio() {
  const [mensaje, setMensaje] = useState("Cargando...");

  useEffect(() => {
    obtenerInicio()
      .then((data) => setMensaje(data.mensaje)) // bienvenida del backend
      .catch((error) => {
        console.error("Error al consumir la API:", error);
        setMensaje("Error al cargar el mensaje");
      });
  }, []);

  return (
    <div style={{ fontFamily: "Arial", padding: "20px" }}>
      <h1>Consumiendo API a la ruta /</h1>
      <p>Mensaje desde la API:</p>
      <strong>{mensaje}</strong>
      <a href=""></a>
    </div>
  );
}

export default MensajeInicio;
