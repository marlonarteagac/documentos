from modelo import db
from modelo.modelo_documento import Documento
from modelo.modelo_cliente import Cliente
from datetime import datetime
from servicios.api_whatsapp import enviar_whatsapp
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
        fecha_expedicion=datetime.strptime(data["fecha_expedicion"], "%Y-%m-%d"),
        fecha_vigencia=datetime.strptime(data["fecha_vigencia"], "%Y-%m-%d"),
        cliente=cliente
    )
    db.session.add(documento)
    db.session.commit()

    # ---- Lógica de vencimiento ----
    hoy = datetime.now().date()
    dias_restantes = (documento.fecha_vigencia - hoy).days

    if dias_restantes <= 60:
        mensaje = (
            f"Hola {cliente.nombre}, tu documento '{documento.tipo}' "
            f"vence en {dias_restantes} días (el {documento.fecha_vigencia})."
        )
        enviar_whatsapp(mensaje, cliente.telefono)

    return documento

def eliminar_documento(id):
    documento = Documento.query.get(id)
    if documento:
        db.session.delete(documento)
        db.session.commit()
        return True
    return False
