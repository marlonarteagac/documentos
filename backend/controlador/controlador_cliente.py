import os
from flask import current_app
from modelo import db
from modelo.modelo_cliente import Cliente
from modelo.modelo_documento import Documento
from datetime import datetime

def crear_cliente(data):

    campos_requeridos = ['cedula','nombre', 'apellido', 'correo', 'telefono', 'cargo', 'area']
    for campo in campos_requeridos:
        if campo not in data:
            raise ValueError(f"Campo requerido faltante: {campo}")

    cliente = Cliente(
        cedula=data["cedula"],
        nombre=data["nombre"],
        apellido=data["apellido"],
        correo=data["correo"],
        telefono=data["telefono"],
        cargo=data["cargo"],
        area=data["area"]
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
        cliente.cargo = data["cargo"]
    if "area" in data:
        cliente.area = data["area"]

    db.session.commit()
    return cliente

#Eliminar cliente con id PUT
def eliminar_cliente(id):
    cliente = Cliente.query.get(id)
    if not cliente:
        return None
 # 🔹 Eliminar documentos asociados y sus archivos
    for doc in cliente.documentos:
        if doc.archivo_pdf:
            ruta_pdf = os.path.join(current_app.config['CARGA_DOCUMENTOS'], doc.archivo_pdf)
            if os.path.exists(ruta_pdf):
                os.remove(ruta_pdf)
        db.session.delete(doc)

    # 🔹 Eliminar el cliente
    db.session.delete(cliente)
    db.session.commit()
    
    return cliente

def crear_cliente_con_documento(data):
    # Validar campos de cliente
    campos_requeridos = ['cedula','nombre', 'apellido', 'correo', 'telefono', 'cargo', 'area']
    for campo in campos_requeridos:
        if campo not in data:
            raise ValueError(f"Campo requerido faltante: {campo}")

    # Crear cliente
    cliente = Cliente(
        cedula=data["cedula"],
        nombre=data["nombre"],
        apellido=data["apellido"],
        correo=data["correo"],
        telefono=data["telefono"],
        cargo=data["cargo"],
        area=data["area"]
    )
    db.session.add(cliente)
    db.session.flush()  # obtiene el id antes de commit

    # Crear documento(s) asociado(s)
    documentos_data = data.get("documentos", [])
    for doc_data in documentos_data:
        documento = Documento(
            tipo=doc_data["tipo"],
            numero=doc_data.get("numero"),
            entidad=doc_data.get("entidad"),
            categoria=doc_data.get("categoria"),
            fecha_expedicion=datetime.strptime(doc_data["fecha_expedicion"], "%Y-%m-%d"),
            fecha_vigencia=datetime.strptime(doc_data["fecha_vigencia"], "%Y-%m-%d"),
            archivo_pdf=doc_data.get("archivo_pdf"),
            cliente_id=cliente.id
        )
        db.session.add(documento)

    db.session.commit()
    return cliente