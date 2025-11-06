import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { API_URL } from "../api/config";
import { useParams, useNavigate } from "react-router-dom";
import * as alertas from "../api/alertas";

function FormularioCrearCliente() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [cliente, setCliente] = useState({
    cedula: "",
    nombre: "",
    apellido: "",
    correo: "",
    telefono: "",
    cargo: "", // cargo_id
    area: "", // area_id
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

  const [areas, setAreas] = useState([]);
  const [cargos, setCargos] = useState([]);

  // ✅ Cargar Áreas al montar
  useEffect(() => {
    const fetchAreas = async () => {
      try {
        const res = await fetch(`${API_URL}/areas`);
        if (!res.ok) throw new Error("No se pudo cargar áreas");
        const data = await res.json();
        setAreas(data);
      } catch (err) {
        console.error(err);
        alertas.mostrarError("No se pudieron cargar las áreas");
      }
    };

    fetchAreas();
  }, []);

  // ✅ Cargar datos del cliente al editar
  useEffect(() => {
    if (!id) return;

    const fetchCliente = async () => {
      try {
        const res = await fetch(`${API_URL}/admin/clientes/${id}`);
        if (!res.ok) throw new Error("No se pudo cargar cliente");
        const data = await res.json();

        setCliente({
          cedula: data.cedula || "",
          nombre: data.nombre || "",
          apellido: data.apellido || "",
          correo: data.correo || "",
          telefono: data.telefono || "",
          cargo: data.cargo_id || "",
          area: data.area_id || "",
        });

        setDocumentos(data.documentos || []);

        if (data.area_id) {
          await cargarCargos(data.area_id, data.cargo_id);
        }

      } catch (err) {
        console.error(err);
        alertas.mostrarError("No se pudieron cargar los datos del cliente");
      }
    };

    fetchCliente();
  }, [id]);

  // ✅ Si cambia el área, cargar cargos de esa área
  const handleClienteChange = (e) => {
    const { name, value } = e.target;
    setCliente((prev) => ({ ...prev, [name]: value }));

    if (name === "area") {
      cargarCargos(value);
      setCliente((prev) => ({ ...prev, cargo: "" }));
    }
  };

  // ✅ Cargar cargos filtrados por Área
  const cargarCargos = async (area_id, cargoToSelect = null) => {
    if (!area_id) {
      setCargos([]);
      return;
    }
    try {
      const res = await fetch(`${API_URL}/cargos/area/${area_id}`);
      if (!res.ok) throw new Error("No se pudieron cargar los cargos");
      const data = await res.json();
      setCargos(data);

      if (cargoToSelect) {
        setCliente((prev) => ({ ...prev, cargo: cargoToSelect }));
      } else {
        setCliente((prev) => ({ ...prev, cargo: "" }));
      }

    } catch (err) {
      console.error(err);
      alertas.mostrarError("No se pudieron cargar los cargos");
    }
  };

  // ✅ Manejo de documentos
  const handleDocumentoChange = (index, e) => {
    const nuevosDocs = [...documentos];
    nuevosDocs[index][e.target.name] = e.target.value;
    setDocumentos(nuevosDocs);

  //verificar que los documentos tengan correcta la fecha y vigencia
  //no sea menor que expedición
    if (e.target.name === "fecha_vigencia" || e.target.name === "fecha_expedicion") {
  const exp = nuevosDocs[index].fecha_expedicion;
  const vig = nuevosDocs[index].fecha_vigencia;

  if (exp && vig && new Date(vig) < new Date(exp)) {
    alertas.mostrarError("La vigencia no puede ser menor que la expedición");
  }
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

  const eliminarDocumento = async (index) => {
    const confirmar = await alertas.confirmarAccion("¿Eliminar este documento?");
    if (!confirmar) return;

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
        alertas.mostrarExito("PDF subido correctamente");
      }
    } catch (err) {
      alertas.mostrarError("Error al subir archivo");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // //verificar que los documentos tengan correcta la fecha y vigencia
  //no sea menor que expedición
  for (let i = 0; i < documentos.length; i++) {
    const doc = documentos[i];

    if (doc.fecha_expedicion && doc.fecha_vigencia) {
      const exp = new Date(doc.fecha_expedicion);
      const vig = new Date(doc.fecha_vigencia);

      if (vig < exp) {
        alertas.mostrarError(
          `Error en el documento #${i + 1}: La fecha de vigencia no puede ser menor a la fecha de expedición`

        );
        return; //no enviar nada al backend
      }
    }
  }
    const payload = { ...cliente, documentos };
    console.log("Payload enviado:", payload);

    try {
      const method = id ? "PUT" : "POST";
      const res = await fetch(
        id ? `${API_URL}/admin/clientes/${id}` : `${API_URL}/admin/clientes`,
        {
          method,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alertas.mostrarError(`Error: ${data.message}`);
        return;
      }

      alertas.mostrarExito(id ? "Cliente actualizado" : "Cliente creado");
      navigate("/admin/clientes");

    } catch (err) {
      console.error(err);
      alertas.mostrarError("Error al guardar cliente");
    }
  };

  const handleCancelar = async () => {
    const confirmar = await alertas.confirmarAccion("¿Cancelar sin guardar?");
    if (confirmar) {
      navigate("/admin/clientes");
    }
  };

  return (
    <div className="card p-4 shadow container mt-4">
      <h2 className="mb-4">{id ? "Editar Cliente" : "Registrar Cliente"}</h2>
      <form onSubmit={handleSubmit}>
        <div className="row g-3">
          
          {/* Campos básicos */}
          <div className="col-md-6">
            <label className="form-label">Cédula</label>
            <input type="text" className="form-control" name="cedula"
              value={cliente.cedula} onChange={handleClienteChange} required />
          </div>

          <div className="col-md-6">
            <label className="form-label">Nombre</label>
            <input type="text" className="form-control" name="nombre"
              value={cliente.nombre} onChange={handleClienteChange} required />
          </div>

          <div className="col-md-6">
            <label className="form-label">Apellido</label>
            <input type="text" className="form-control" name="apellido"
              value={cliente.apellido} onChange={handleClienteChange} required />
          </div>

          <div className="col-md-6">
            <label className="form-label">Correo</label>
            <input type="email" className="form-control" name="correo"
              value={cliente.correo} onChange={handleClienteChange} required />
          </div>

          <div className="col-md-6">
            <label className="form-label">Teléfono</label>
            <input type="text" className="form-control" name="telefono"
              value={cliente.telefono} onChange={handleClienteChange} />
          </div>

          {/* ✅ Área */}
          <div className="col-md-6">
            <label className="form-label">Área</label>
            <select className="form-control" name="area"
              value={cliente.area} onChange={handleClienteChange} required>
              <option value="">Seleccione área</option>
              {areas.map((a) => (
                <option key={a.id} value={a.id}>{a.nombre}</option>
              ))}
            </select>
          </div>

          {/* ✅ Cargo filtrado */}
          <div className="col-md-6">
            <label className="form-label">Cargo</label>
            <select className="form-control" name="cargo"
              value={cliente.cargo} onChange={handleClienteChange} required>
              <option value="">Seleccione cargo</option>
              {cargos.map((c) => (
                <option key={c.id} value={c.id}>{c.nombre}</option>
              ))}
            </select>
          </div>
        </div>

        <hr className="my-4" />
        <h4>Documentos</h4>

        {documentos.map((doc, index) => (
          <div key={index} className="border p-3 mb-3 rounded">

            {/* Campos Documento */}
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Tipo</label>
                <select className="form-control" name="tipo"
                  value={doc.tipo} onChange={(e) => handleDocumentoChange(index, e)}>
                  <option value="">Seleccione un tipo</option>
                  <option value="Soat">Soat</option>
                  <option value="Tecnomecanica">Tecnomecanica</option>
                  <option value="Licencia Conduccion">Licencia Conducción</option>
                </select>
              </div>

              <div className="col-md-6">
                <label className="form-label">Número</label>
                <input type="text" className="form-control" name="numero"
                  value={doc.numero} onChange={(e) => handleDocumentoChange(index, e)} />
              </div>

              <div className="col-md-6">
                <label className="form-label">Entidad</label>
                <input type="text" className="form-control" name="entidad"
                  value={doc.entidad} onChange={(e) => handleDocumentoChange(index, e)} />
              </div>

              <div className="col-md-6">
                <label className="form-label">Categoría</label>
                <input type="text" className="form-control" name="categoria"
                  value={doc.categoria} onChange={(e) => handleDocumentoChange(index, e)} />
              </div>

              <div className="col-md-6">
                <label className="form-label">Fecha Expedición</label>
                <input type="date" className="form-control" name="fecha_expedicion"
                  value={doc.fecha_expedicion} onChange={(e) => handleDocumentoChange(index, e)} />
              </div>

              <div className="col-md-6">
                <label className="form-label">Fecha Vigencia</label>
                <input type="date" className="form-control" name="fecha_vigencia"
                  value={doc.fecha_vigencia} onChange={(e) => handleDocumentoChange(index, e)} />
              </div>

              <div className="col-md-12">
                <label className="form-label">Archivo PDF</label>
                <input type="file" accept="application/pdf"
                  className="form-control"
                  onChange={(e) => handleArchivoChange(index, e)} />
              </div>
            </div>

            <button type="button" className="btn btn-danger mt-3"
              onClick={() => eliminarDocumento(index)}>
              Eliminar Documento
            </button>
          </div>
        ))}

        <button type="button" className="btn btn-secondary mb-3"
          onClick={agregarDocumento}>
          Agregar Documento
        </button>

        <div>
          <button type="submit" className="btn btn-primary">
            {id ? "Actualizar Cliente" : "Guardar Cliente"}
          </button>
          <button type="button" className="btn btn-danger ms-3"
            onClick={handleCancelar}>
            Cancelar
          </button>
        </div>

      </form>
    </div>
  );
}

export default FormularioCrearCliente;
