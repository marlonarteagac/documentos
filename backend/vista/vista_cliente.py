from flask import Blueprint, request, jsonify
from backend.autenticacion.aute_token import roles_requeridos
from backend.controlador.controlador_cliente import (
    obtener_clientes,
    obtener_cliente,)

cliente_bp = Blueprint("cliente_bp", __name__)


# obtener clientes
@cliente_bp.route("/clientes", methods=["GET"])
@roles_requeridos("admin","usuario")
def get_clientes():
    clientes = obtener_clientes()
    return jsonify([c.to_dict() for c in clientes])


# consulta cliente por id
@cliente_bp.route("/clientes/<int:id>", methods=["GET"])
def get_cliente(id):
    c = obtener_cliente(id)
    if not c:
        return jsonify({"error": "Cliente no encontrado"}), 404
    return jsonify(c.to_dict())
