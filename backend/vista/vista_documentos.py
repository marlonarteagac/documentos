from flask import Blueprint, request, jsonify
from controlador.controlador_documento import crear_documento, obtener_documentos, obtener_documento, eliminar_documento

documento_bp = Blueprint("documento_bp", __name__)

@documento_bp.route("/documentos", methods=["GET"])
def get_documentos():
    documentos = obtener_documentos()
    return jsonify([
        {"id": d.id, "tipo": d.tipo, "fecha_vigencia": d.fecha_vigencia.strftime("%Y-%m-%d"), "cliente_id": d.cliente_id}
        for d in documentos
    ])
