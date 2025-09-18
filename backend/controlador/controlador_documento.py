from modelo import db
from modelo.modelo_documento import Documento
from modelo.modelo_cliente import Cliente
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

    documento = Documento(
        tipo=data["tipo"],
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
