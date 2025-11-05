import os
from flask import current_app
from backend.modelo import db
from backend.modelo.modelo_cliente import Cliente
from backend.modelo.modelo_documento import Documento
from datetime import datetime


def crear_cliente(data):

    campos_requeridos = ['cedula', 'nombre', 'apellido',
                         'correo', 'telefono', 'cargo', 'area']
    for campo in campos_requeridos:
        if campo not in data:
            raise ValueError(f"Campo requerido faltante: {campo}")

    cliente = Cliente(
        cedula=data['cedula'],
        nombre=data['nombre'],
        apellido=data['apellido'],
        correo=data['correo'],
        telefono=data['telefono'],
        cargo_id=data['cargo'],  
        area_id=data['area']     
    )

    db.session.add(cliente)
    db.session.commit()

    return cliente


def obtener_clientes():
    return Cliente.query.all()


def obtener_cliente(id):
    return Cliente.query.get(id)


def actualizar_cliente(id, data):
    cliente = Cliente.query.get(id)
    if not cliente:
        return None

    if "cedula" in data:
        cliente.cedula = data["cedula"]
    if "nombre" in data:
        cliente.nombre = data["nombre"]
    if "apellido" in data:
        cliente.apellido = data["apellido"]
    if "correo" in data:
        cliente.correo = data["correo"]
    if "telefono" in data:
        cliente.telefono = data["telefono"]
    if "cargo" in data:
        cliente.cargo_id = data["cargo"]  
    if "area" in data:
        cliente.area_id = data["area"]    

    db.session.commit()
    return cliente


def eliminar_cliente(id):
    cliente = Cliente.query.get(id)
    if not cliente:
        return None

    # 🔹 Eliminar documentos asociados y sus archivos
    for doc in cliente.documentos:
        if doc.archivo_pdf:
            ruta_pdf = os.path.join(
                current_app.config['CARGA_DOCUMENTOS'], doc.archivo_pdf)
            if os.path.exists(ruta_pdf):
                os.remove(ruta_pdf)
        db.session.delete(doc)

    # 🔹 Eliminar el cliente
    db.session.delete(cliente)
    db.session.commit()

    return cliente


def crear_cliente_con_documento(data):

    campos_requeridos = ['cedula', 'nombre', 'apellido',
                         'correo', 'telefono', 'cargo', 'area']
    for campo in campos_requeridos:
        if campo not in data:
            raise ValueError(f"Campo requerido faltante: {campo}")

  
    cliente = Cliente(
        cedula=data["cedula"],
        nombre=data["nombre"],
        apellido=data["apellido"],
        correo=data["correo"],
        telefono=data["telefono"],
        cargo_id=data["cargo"], 
        area_id=data["area"]     
    )

    db.session.add(cliente)
    db.session.flush()

    documentos_data = data.get("documentos", [])

    for doc_data in documentos_data:

        fecha_exp = None
        fecha_vig = None
        if doc_data.get("fecha_expedicion"):
            fecha_exp = datetime.strptime(doc_data["fecha_expedicion"], "%Y-%m-%d")
        if doc_data.get("fecha_vigencia"):
            fecha_vig = datetime.strptime(doc_data["fecha_vigencia"], "%Y-%m-%d")

        documento = Documento(
            tipo=doc_data.get("tipo"),
            numero=doc_data.get("numero"),
            entidad=doc_data.get("entidad"),
            categoria=doc_data.get("categoria"),
            fecha_expedicion=fecha_exp,
            fecha_vigencia=fecha_vig,
            archivo_pdf=doc_data.get("archivo_pdf"),
            cliente_id=cliente.id
        )
        db.session.add(documento)

    db.session.commit()
    return cliente
