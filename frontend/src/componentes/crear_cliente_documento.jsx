import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function FormularioCrearCliente() {
  const [cliente, setCliente] = useState({
    cedula: "",
    nombre: "",
    apellido: "",
    correo: "",
    telefono: "",
    cargo: "",
    area: "",
  });

  const [documentos, setDocumentos] = useState([
    {
      tipo: "",
      numero: "",
      entidad: "",
      categoria: "",
      fecha_expedicion: "",
      fecha_vigencia: "",
    },
  ]);

  // Manejo de cambios en cliente
  const handleClienteChange = (e) => {
    setCliente({ ...cliente, [e.target.name]: e.target.value });
  };

  // Manejo de cambios en documentos
  const handleDocumentoChange = (index, e) => {
    const nuevosDocs = [...documentos];
    nuevosDocs[index][e.target.name] = e.target.value;
    setDocumentos(nuevosDocs);
  };

  // Agregar documento extra
  const agregarDocumento = () => {
    setDocumentos([
      ...documentos,
      {
        tipo: "",
        numero: "",
        entidad: "",
        categoria: "",
        fecha_expedicion: "",
        fecha_vigencia: "",
      },
    ]);
  };
// Eliminar un documento por índice
const eliminarDocumento = (index) => {
  const nuevosDocs = documentos.filter((_, i) => i !== index);
  setDocumentos(nuevosDocs);
};
  // Enviar datos al backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...cliente, documentos };

    try {
      const res = await fetch("http://localhost:5000/admin/clientes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      alert("✅ Cliente creado con éxito");
      console.log(data);
    } catch (err) {
      console.error(err);
      alert("❌ Error al crear cliente");
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Registrar Cliente</h2>
      <form onSubmit={handleSubmit}>
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label">Cédula</label>
            <input
              type="text"
              className="form-control"
              name="cedula"
              value={cliente.cedula}
              onChange={handleClienteChange}
              required
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Nombre</label>
            <input
              type="text"
              className="form-control"
              name="nombre"
              value={cliente.nombre}
              onChange={handleClienteChange}
              required
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Apellido</label>
            <input
              type="text"
              className="form-control"
              name="apellido"
              value={cliente.apellido}
              onChange={handleClienteChange}
              required
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Correo</label>
            <input
              type="email"
              className="form-control"
              name="correo"
              value={cliente.correo}
              onChange={handleClienteChange}
              required
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Teléfono</label>
            <input
              type="text"
              className="form-control"
              name="telefono"
              value={cliente.telefono}
              onChange={handleClienteChange}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Cargo</label>
            <input
              type="text"
              className="form-control"
              name="cargo"
              value={cliente.cargo}
              onChange={handleClienteChange}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Área</label>
            <input
              type="text"
              className="form-control"
              name="area"
              value={cliente.area}
              onChange={handleClienteChange}
            />
          </div>
        </div>

        <hr className="my-4" />
        <h4>Documentos</h4>

        {documentos.map((doc, index) => (
          <div key={index} className="border p-3 mb-3 rounded">
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Tipo</label>
                <input
                  type="text"
                  className="form-control"
                  name="tipo"
                  value={doc.tipo}
                  onChange={(e) => handleDocumentoChange(index, e)}
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Número</label>
                <input
                  type="text"
                  className="form-control"
                  name="numero"
                  value={doc.numero}
                  onChange={(e) => handleDocumentoChange(index, e)}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Entidad</label>
                <input
                  type="text"
                  className="form-control"
                  name="entidad"
                  value={doc.entidad}
                  onChange={(e) => handleDocumentoChange(index, e)}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Categoría</label>
                <input
                  type="text"
                  className="form-control"
                  name="categoria"
                  value={doc.categoria}
                  onChange={(e) => handleDocumentoChange(index, e)}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Fecha Expedición</label>
                <input
                  type="date"
                  className="form-control"
                  name="fecha_expedicion"
                  value={doc.fecha_expedicion}
                  onChange={(e) => handleDocumentoChange(index, e)}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Fecha Vigencia</label>
                <input
                  type="date"
                  className="form-control"
                  name="fecha_vigencia"
                  value={doc.fecha_vigencia}
                  onChange={(e) => handleDocumentoChange(index, e)}
                />
                
              </div>
              
            </div><br></br>
                  <button
          type="button"
          className="btn btn-danger mb-3"
          onClick={() => eliminarDocumento(index)}
        >
          Eliminar Documento
        </button>
          </div>
        ))}

        <button
          type="button"
          className="btn btn-secondary mb-3"
          onClick={agregarDocumento}
        >
          Agregar Documento
        </button>

        


        <div>
          <button type="submit" className="btn btn-primary">
            Guardar Cliente
          </button>
        </div>
      </form>
    </div>
  );
}

export default FormularioCrearCliente