from functools import wraps
from flask import request, jsonify
from flask_jwt_extended import (
    JWTManager, create_access_token, jwt_required,
    get_jwt_identity, get_jwt, verify_jwt_in_request
)

jwt = JWTManager()  # ← se inicializa en app.py


def crear_token(usuario_id, rol):
    """
    Crea un JWT con información de usuario y rol.
    """
    claims = {"rol": rol}
    token = create_access_token(identity=str(
        usuario_id), additional_claims=claims)
    return token


def validar_token(fn):
    """
    Decorador genérico: protege rutas que requieran token válido.
    Reemplaza el token fijo por un JWT real.
    """
    @wraps(fn)
    @jwt_required()  # Verifica automáticamente firma y expiración
    def wrapper(*args, **kwargs):
        return fn(*args, **kwargs)
    return wrapper


def roles_requeridos(*roles_permitidos):
    """
    Decorador que valida si el usuario tiene alguno de los roles permitidos.
    También valida que el JWT sea válido.
    """
    def decorator(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            # Verifica el token
            verify_jwt_in_request()
            claims = get_jwt()
            rol_usuario = claims.get("rol")

            if rol_usuario not in roles_permitidos:
                return jsonify({"msg": "No autorizado para este rol"}), 403

            return fn(*args, **kwargs)
        return wrapper
    return decorator
