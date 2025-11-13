from flask import Blueprint, jsonify
from backend.autenticacion.aute_token import roles_requeridos
from backend.servicios.notificacion_whatsapp import enviar_whatsapp
from backend.modelo import db, Documento
from datetime import datetime

notificaciones_bp = Blueprint("notificaciones", __name__)

@notificaciones_bp.route("/notificar/documentos", methods=["POST"])
@roles_requeridos("admin")
def notificar_documentos():
    hoy = datetime.now().date()
    documentos = Documento.query.all()
    enviados = []

    for doc in documentos:
        dias_restantes = (doc.fecha_vigencia - hoy).days
        if dias_restantes <= 60:
            mensaje = (
                f"Hola {doc.cliente_rel.nombre}, tu documento '{doc.tipo}' con número {doc.numero} "
                f"vence el {doc.fecha_vigencia}. Te quedan {dias_restantes} días. ¡No olvides renovarlo!"
            )
            telefono = "57" + str(doc.cliente_rel.telefono)
            respuesta = enviar_whatsapp(telefono, mensaje)
            enviados.append({
                "cliente": doc.cliente_rel.nombre,
                "telefono": telefono,
                "documento": doc.tipo,
                "dias_restantes": dias_restantes,
                "respuesta": respuesta
            })

    return jsonify({
        "total_enviados": len(enviados),
        "detalles": enviados
    })
