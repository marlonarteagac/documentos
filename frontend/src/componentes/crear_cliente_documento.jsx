import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { API_URL } from "../api/config";
import { useParams, useNavigate } from "react-router-dom";
import ToastMensaje from "./alertas"
function FormularioCrearCliente() {
  const { id } = useParams();
  const navigate = useNavigate();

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

  //si existe id, cargamos los datos del cliente
  useEffect(() => {
    if (!id) return; // modo creación

    const fetchCliente = async () => {
      try {
        const res = await fetch(`${API_URL}/admin/clientes/${id}`);
        const data = await res.json();

        setCliente({
          cedula: data.cedula || "",
          nombre: data.nombre || "",
          apellido: data.apellido || "",
          correo: data.correo || "",
          telefono: data.telefono || "",
          cargo: data.cargo || "",
          area: data.area || "",
        });

        setDocumentos(
          data.documentos && data.documentos.length > 0 ? data.documentos : []
        );
      } catch (err) {
        console.error("Error al cargar cliente:", err);
        alert("No se pudieron cargar los datos del cliente");
      }
    };

    fetchCliente();
  }, [id]);

  // 🔹 Estado para controlar el toast-alertas sin alert
  const [toast, setToast] = useState({
    show: false,
    mensaje: "",
    tipo: "success", // success | error
  });

  const mostrarToast = (mensaje, tipo = "success") => {
    setToast({ show: true, mensaje, tipo });
  };

  // 🔹 Manejo de cambios en cliente
  const handleClienteChange = (e) => {
    setCliente({ ...cliente, [e.target.name]: e.target.value });
    
  };

  // 🔹 Manejo de cambios en documentos
  const handleDocumentoChange = (index, e) => {
    const nuevosDocs = [...documentos];
    nuevosDocs[index][e.target.name] = e.target.value;
    setDocumentos(nuevosDocs);
  };
  const handleCancelar = () => {
    const confirmar = window.confirm(
      "¿Seguro que deseas cancelar? Los cambios no se guardarán."
    );
    if (confirmar) {
      navigate("/admin/clientes");
    }
  };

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

  const eliminarDocumento = (index) => {
    const nuevosDocs = documentos.filter((_, i) => i !== index);
    setDocumentos(nuevosDocs);
  };

  const handleArchivoChange = async (index, e) => {
    const archivo = e.target.files[0];
    if (!archivo) return;

    const formData = new FormData();
    formData.append("archivo", archivo);

    try {
      const res = await fetch(`${API_URL}/admin/clientes/subir_pdf`, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.archivo_pdf) {
        const nuevosDocs = [...documentos];
        nuevosDocs[index].archivo_pdf = data.archivo_pdf;
        setDocumentos(nuevosDocs);
        mostrarToast("Documento PDF subido correctamente", "success");
      } else {
        alert("No se pudo guardar el archivo");
      }
    } catch (err) {
      console.error("Error al subir archivo:", err);
      alert("Error al subir el archivo");
    }
  };

  // 🔹 Guardar o actualizar cliente
  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...cliente, documentos };
    console.log("Payload enviado:", JSON.stringify(payload, null, 2));

    try {
      const method = id ? "PUT" : "POST";
      const url = id
        ? `${API_URL}/admin/clientes/${id}`
        : `${API_URL}/admin/clientes`;

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(`Error: ${data.message || "No se pudo guardar el cliente"}`);
        return;
      }

      alert(id ? "Cliente actualizado con éxito" : "Cliente creado con éxito");
      navigate("/admin/clientes")
      
    } catch (err) {
      console.error(err);
      alert(" Error al guardar cliente");
    }
  };

  return (
    <div className="card p-4 shadow container mt-4">
      <h2 className="mb-4">{id ? "Editar Cliente" : "Registrar Cliente"}</h2>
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
            <select
              type="text"
              className="form-control"
              name="area"
              value={cliente.area}
              onChange={handleClienteChange}
            >
              <option value="">Seleccione área</option>
              <option value="Gerencia General">Gerencia General</option>
              <option value="Administrativa">Administrativa</option>
              <option value="Comercial">Comercial</option>
              <option value="Planeacion y contruccion">
                Planeacion y contrucción
              </option>
            </select>
          </div>
        </div>

        <hr className="my-4" />
        <h4>Documentos</h4>

        {documentos.map((doc, index) => (
          <div key={index} className="border p-3 mb-3 rounded">
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Tipo</label>
                <select
                  type="text"
                  className="form-control"
                  name="tipo"
                  value={doc.tipo}
                  onChange={(e) => handleDocumentoChange(index, e)}
                >
                  <option value="">Seleccione un tipo </option>
                  <option value="Soat">Soat</option>
                  <option value="Tecnomecanica">Tecnomecanica</option>
                  <option value="Licencia Conduccion">
                    Licencia conducción
                  </option>
                </select>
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

              <div className="col-md-12">
                <label className="form-label">Archivo PDF</label>
                <input
                  type="file"
                  accept="application/pdf"
                  className="form-control"
                  onChange={(e) => handleArchivoChange(index, e)}
                />
              </div>
            </div>

            <button
              type="button"
              className="btn btn-danger mt-3"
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
            {id ? "Actualizar Cliente" : "Guardar Cliente"}
          </button>

          <button
            type="button"
            className="btn btn-danger ms-3"
            onClick={handleCancelar}
          >
            Cancelar
          </button>
        </div>
      </form>
      <ToastMensaje
        show={toast.show}
        onClose={() => setToast({ ...toast, show: false })}
        mensaje={toast.mensaje}
        tipo={toast.tipo}
      />
    </div>
  );
}

export default FormularioCrearCliente;
