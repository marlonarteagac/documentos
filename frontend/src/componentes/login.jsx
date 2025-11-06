import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { API_URL } from "../api/config";

const veoliaLogo = "https://upload.wikimedia.org/wikipedia/commons/c/c9/RGB_VEOLIA_HD.png";

function Login() {
  const [usuario, setUsuario] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          usuario: usuario,
          password: contrasena,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("usuario", data.usuario);
        localStorage.setItem("rol", data.rol);
        localStorage.setItem("token", data.access_token);
        navigate(data.rol === "admin" ? "/admin/clientes" : "/clientes");
      } else {
        setError(data.msg || "Credenciales incorrectas");
      }
    } catch (error) {
      console.error("Error en el login:", error);
      setError("Credenciales incorrectas");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-box">
        <img src={veoliaLogo} alt="Logo Veolia" className="login-logo" />

        <h4 className="text-center mb-3">Iniciar Sesión</h4>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3 text-start">
            <label className="form-label">Usuario</label>
            <input
              type="text"
              className="form-control"
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              required
            />
          </div>

          <div className="mb-3 text-start">
            <label className="form-label">Contraseña</label>
            <input
              type="password"
              className="form-control"
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
              required
            />
          </div>

          <button className="btn w-100 btn btn-sm btn-danger" type="submit">
            Ingresar
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
