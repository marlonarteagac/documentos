from flask import Blueprint, request, jsonify
from backend.modelo.modelo_usuario import Usuario
from backend.autenticacion.aute_token import crear_token
login_bp = Blueprint("login", __name__)


@login_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    usuario_input = data.get("usuario")
    password_input = data.get("password")

    usuario_db = Usuario.query.filter_by(usuario=usuario_input).first()

    # creamos un token para el usuario, usamos la función y le pasamos
    # usuario y rol a esa funcoon
    token = crear_token(usuario_db.id, usuario_db.rol)
    if not usuario_db or not usuario_db.check_password(password_input):
        return jsonify({"msg": "Credenciales incorrectas"}), 401

# retornamos el json con los datos
    return jsonify({
        "usuario": usuario_db.usuario,
        "rol": usuario_db.rol,
        "access_token": token
    }), 200
