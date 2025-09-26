import { useState } from "react";

function FormularioCrearCliente({ onCrear, onCancelar }) {
  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    cargo: "",
    area: "",
    correo: "",
    telefono: "",
  });

  const [errores, setErrores] = useState({});

  const validar = () => {
    const newErrors = {};
    if (!formData.nombre.trim()) newErrors.nombre = "El nombre es requerido";
    if (!formData.apellido.trim()) newErrors.apellido = "El apellido es requerido";
    if (!formData.correo.trim()) newErrors.correo = "El correo es requerido";
    if (!formData.telefono.trim()) newErrors.telefono = "El teléfono es requerido";
    setErrores(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validar()) return;

    // Llamar a la función que guarda el cliente (debe venir del padre)
    onCrear(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h4 className="mb-3">Crear Nuevo Cliente</h4>

      <div className="mb-3">
        <label className="form-label">Nombre</label>
        <input
          type="text"
          name="nombre"
          className={`form-control ${errores.nombre ? "is-invalid" : ""}`}
          value={formData.nombre}
          onChange={handleChange}
        />
        {errores.nombre && <div className="invalid-feedback">{errores.nombre}</div>}
      </div>

      <div className="mb-3">
        <label className="form-label">Apellido</label>
        <input
          type="text"
          name="apellido"
          className={`form-control ${errores.apellido ? "is-invalid" : ""}`}
          value={formData.apellido}
          onChange={handleChange}
        />
        {errores.apellido && <div className="invalid-feedback">{errores.apellido}</div>}
      </div>

      <div className="mb-3">
        <label className="form-label">Cargo</label>
        <input
          type="text"
          name="cargo"
          className="form-control"
          value={formData.cargo}
          onChange={handleChange}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Área</label>
        <input
          type="text"
          name="area"
          className="form-control"
          value={formData.area}
          onChange={handleChange}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Correo</label>
        <input
          type="email"
          name="correo"
          className={`form-control ${errores.correo ? "is-invalid" : ""}`}
          value={formData.correo}
          onChange={handleChange}
        />
        {errores.correo && <div className="invalid-feedback">{errores.correo}</div>}
      </div>

      <div className="mb-3">
        <label className="form-label">Teléfono</label>
        <input
          type="text"
          name="telefono"
          className={`form-control ${errores.telefono ? "is-invalid" : ""}`}
          value={formData.telefono}
          onChange={handleChange}
        />
        {errores.telefono && <div className="invalid-feedback">{errores.telefono}</div>}
      </div>

      <div className="d-flex justify-content-end">
        <button type="button" className="btn btn-secondary me-2" onClick={onCancelar}>
          Cancelar
        </button>
        <button type="submit" className="btn btn-primary">
          Crear
        </button>
      </div>
    </form>
  );
}

export default FormularioCrearCliente;
