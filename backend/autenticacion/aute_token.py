from functools import wraps
from flask import request, jsonify

# 🔑 Token fijo para pruebas
ADMIN_TOKEN = "12345"

def validar_token(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        auth_header = request.headers.get("Authorization")

        print("Authorization Header recibido:", auth_header)

        if not auth_header:
            return jsonify({"error": "Token requerido"}), 401

        try:
            scheme, token = auth_header.split()
        except ValueError:
            return jsonify({"error": "Formato inválido de token"}), 401

        if scheme.lower() != "bearer" or token != ADMIN_TOKEN:
            return jsonify({"error": "Token inválido"}), 403

        return f(*args, **kwargs)

    return decorated
