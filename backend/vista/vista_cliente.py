from flask import Blueprint, request, jsonify
from controlador.controlador_cliente import crear_cliente, obtener_clientes, obtener_cliente, actualizar_cliente, eliminar_cliente

cliente_bp = Blueprint("cliente_bp", __name__)

@cliente_bp.route("/clientes", methods=["POST"])
def post_cliente():

    data = request.get_json()
    
    if not data:
        return jsonify({"error": "Datos JSON requeridos"}), 400
    
    nuevo_cliente = crear_cliente(data)
    
    if not nuevo_cliente:
        return jsonify({"error": "No se pudo crear el cliente"}), 400
    
    return jsonify({
        "message": "Cliente creado exitosamente",
        "cliente": {
            "cedula": nuevo_cliente.cedula,
            "nombre": nuevo_cliente.nombre,
            "apellido": nuevo_cliente.apellido,
            "correo": nuevo_cliente.correo,
            "telefono": nuevo_cliente.telefono,
            "cargo": nuevo_cliente.cargo,
            "area": nuevo_cliente.area
        }
    }), 201
    
#obtener clientes
@cliente_bp.route("/clientes", methods=["GET"])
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

# Actualizar el cliente
@cliente_bp.route("/clientes/<int:id>", methods=["PUT"])
def put_cliente(id):
    data = request.get_json()
    c = actualizar_cliente(id, data)
    if not c:
        return jsonify({"error": "Cliente no encontrado"}), 404
    return jsonify(c.to_dict())
    
@cliente_bp.route("/clientes/<int:id>", methods=["DELETE"])
def delete_cliente(id):
    """
    Endpoint para eliminar un cliente por ID
    """
    c = eliminar_cliente(id)
    
    if not c:
        return jsonify({
            "error": "Cliente no encontrado",
            "message": f"No existe un cliente con ID {id}"
        }), 404
    
    return jsonify( {
        "message": "Cliente eliminado exitosamente",}
       
    ), 200