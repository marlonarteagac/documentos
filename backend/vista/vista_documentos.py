from flask import Blueprint, request, jsonify
from backend.controlador.controlador_documento import (
    obtener_documentos, 
    )

documento_bp = Blueprint("documento_bp", __name__)


@documento_bp.route("/documentos", methods=["GET"])
def get_documentos():
    documentos = obtener_documentos()
    return jsonify([ [d.to_dict() for d in documentos]   ])
