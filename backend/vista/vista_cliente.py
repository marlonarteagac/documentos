from flask import Blueprint, request, jsonify
from controlador.controlador_cliente import crear_cliente, obtener_clientes, obtener_cliente

cliente_bp = Blueprint("cliente_bp", __name__)


@cliente_bp.route("/clientes", methods=["GET"])
def get_clientes():
    clientes = obtener_clientes()
    return jsonify([
        {
            "id": c.id,
            "nombre": c.nombre,
            "apellido": c.apellido,
            "correo": c.correo,
            "telefono": c.telefono,
            "cargo": c.cargo,
            "area": c.area,
            "documentos": [
                {"id": d.id,
                 "tipo": d.tipo,
                 "numero": d.numero,
                 "entidad": d.entidad,
                 "categoria": d.categoria,
                 "fecha_expedicion": d.fecha_expedicion.strftime("%Y-%m-%d"),
                 "fecha_vigencia": d.fecha_vigencia.strftime("%Y-%m-%d")}
                for d in c.documentos
            ]
        }
        for c in clientes
    ])

