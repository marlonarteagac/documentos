from flask import Blueprint, request, jsonify
from modelo.modelo_usuario import Usuario

login_bp = Blueprint("login", __name__)

@login_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json()

    usuario_input = data.get("usuario")
    password_input = data.get("password")

    usuario_db = Usuario.query.filter_by(usuario=usuario_input).first()

    if not usuario_db or not usuario_db.check_password(password_input):
        return jsonify({"msg": "Credenciales incorrectas"}), 401

    return jsonify({
        "usuario": usuario_db.usuario,
        "rol": usuario_db.rol
    }), 200
