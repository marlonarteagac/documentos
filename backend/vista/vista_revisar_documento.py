from datetime import datetime
from flask import jsonify, Blueprint
from backend.servicios.notificacion_whatsapp import enviar_whatsapp
from backend.modelo import Documento
from backend.autenticacion.aute_token import roles_requeridos
revisar_documentos_bp = Blueprint("revisar_documento", __name__)


@revisar_documentos_bp.route("/revisar/documento", methods=["GET"])
@roles_requeridos("admin")
def revisar_documento():
    documentos = Documento.query.all()
    hoy = datetime.now().date()
    resultados = []

    for doc in documentos:
        vence = doc.fecha_vigencia
        dias_restantes = (vence - hoy).days

        if dias_restantes < 0:
            estado = "vencido"
            respuesta = None
        elif dias_restantes <= 60:
            estado = "por vencer"
            mensaje = (
                f"Hola {doc.cliente_rel.nombre}, tu documento '{doc.tipo}' con número {doc.numero} "
                f"vence el {vence}. Te quedan {dias_restantes} días. ¡No olvides renovarlo!"
            )
            telefono = "57"+str(doc.cliente_rel.telefono)
            respuesta = enviar_whatsapp(telefono, mensaje)
        else:
            estado = "vigente"
            respuesta = None

        resultados.append({
            "documento": doc.tipo,
            "numero": doc.numero,
            "vence": str(vence),
            "dias_restantes": dias_restantes,
            "estado": estado,
            "cliente": {
                "nombre": doc.cliente_rel.nombre,
                "telefono": doc.cliente_rel.telefono
            },
         "whatsapp": respuesta
        })

    return jsonify(resultados)
