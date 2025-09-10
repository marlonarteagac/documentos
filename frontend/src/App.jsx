import { useEffect, useState } from "react";

function App() {
  const [mensaje, setMensaje] = useState("Cargando...");

  useEffect(() => {
    fetch("http://127.0.0.1:5000/") // 👈 tu endpoint Flask
      .then((res) => res.json())
      .then((data) => {
        setMensaje(data.mensaje); // asumiendo que tu API devuelve {"message": "..."}
      })
      .catch((error) => {
        console.error("Error al consumir la API:", error);
        setMensaje("Error al cargar el mensaje");
      });
  }, []);

  return (
    <div style={{ fontFamily: "Arial", padding: "20px" }}>
      <h1>Frontend en React</h1>
      <p>Mensaje desde la API:</p>
      <strong>{mensaje}</strong>
    </div>
  );
}

export default App;
