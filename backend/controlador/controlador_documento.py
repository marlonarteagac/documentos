from backend.modelo import db
from backend.modelo.modelo_documento import Documento
from backend.modelo.modelo_cliente import Cliente
from datetime import datetime


def obtener_documentos(cliente_id=None):
    if cliente_id:
        return Documento.query.filter_by(cliente_id=cliente_id).all()
    return Documento.query.all()


def obtener_documento(id):
    return Documento.query.get(id)


def crear_documento(cliente_id, data):
    cliente = Cliente.query.get(cliente_id)
    if not cliente:
        return None

    # Crear documento
    documento = Documento(
        tipo=data["tipo"],
        numero=data.get("numero"),
        entidad=data.get("entidad"),
        categoria=data.get("categoria"),
        fecha_expedicion=datetime.strptime(
            data["fecha_expedicion"], "%Y-%m-%d"),
        fecha_vigencia=datetime.strptime(data["fecha_vigencia"], "%Y-%m-%d"),
        cliente=cliente
    )
    db.session.add(documento)
    db.session.commit()

    return documento


def eliminar_documento(id):
    documento = Documento.query.get(id)
    if documento:
        db.session.delete(documento)
        db.session.commit()
        return True
    return False


def actualizar_documento(cliente_id, documento):
    for doc_data in documento:
        doc = Documento.query.get(doc_data.get("id"))

        if doc:  # Si existe, actualizar
            doc.tipo = doc_data.get("tipo", doc.tipo)
            doc.numero = doc_data.get("numero", doc.numero)
            doc.entidad = doc_data.get("entidad", doc.entidad)
            doc.categoria = doc_data.get("categoria", doc.categoria)

            # 🔹 Convierte correctamente a date
            if "fecha_expedicion" in doc_data and doc_data["fecha_expedicion"]:
                doc.fecha_expedicion = datetime.strptime(
                    doc_data["fecha_expedicion"], "%Y-%m-%d"
                ).date()

            if "fecha_vigencia" in doc_data and doc_data["fecha_vigencia"]:
                doc.fecha_vigencia = datetime.strptime(
                    doc_data["fecha_vigencia"], "%Y-%m-%d"
                ).date()

            if "archivo_pdf" in doc_data and doc_data["archivo_pdf"] != doc.archivo_pdf:
                doc.archivo_pdf = doc_data["archivo_pdf"]

        else:  # Si no existe, crear uno nuevo
            nuevo = Documento(
                tipo=doc_data["tipo"],
                numero=doc_data.get("numero"),
                entidad=doc_data.get("entidad"),
                categoria=doc_data.get("categoria"),
                fecha_expedicion=datetime.strptime(
                    doc_data["fecha_expedicion"], "%Y-%m-%d"
                ).date(),
                fecha_vigencia=datetime.strptime(
                    doc_data["fecha_vigencia"], "%Y-%m-%d"
                ).date(),
                archivo_pdf=doc_data.get("archivo_pdf"),
                cliente_id=cliente_id
            )
            db.session.add(nuevo)

    db.session.commit()  
    return True
