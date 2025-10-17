from flask import Blueprint, jsonify

inicio_bp = Blueprint("inicio", __name__)


@inicio_bp.route("/", methods=["GET"])
def inicio():
    return jsonify({"mensaje": "Bienvenidos a la api de gestion de beneficios para motocicletas de los colaboradores"})
