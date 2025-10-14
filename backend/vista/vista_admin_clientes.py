from flask import Blueprint, jsonify, request, current_app, send_from_directory
from werkzeug.utils import secure_filename
import os
from autenticacion.aute_token import validar_token
from controlador.controlador_documento import crear_documento, actualizar_documento
from controlador.controlador_cliente import (
    crear_cliente_con_documento,
    obtener_clientes,
    obtener_cliente,
    crear_cliente,
    actualizar_cliente,
    eliminar_cliente)

#creamos el blueprint para administracion de los usuarios
admin_clientes_bp = Blueprint("admin_clientes_bp", __name__)

#ruta para ver los clientes existentes
@admin_clientes_bp.route("/admin/clientes", methods=["GET"])
#@validar_token
def get_clientes():
    clientes = obtener_clientes()
    return jsonify([c.to_dict() for c in clientes])


# ruta para para ver clientes por id(generado utomatico en la bd proximamente por cedula)
@admin_clientes_bp.route("/admin/clientes/<int:id>", methods=["GET"])
def get_cliente(id):
    c = obtener_cliente(id)
    if not c:
        return jsonify({"error": "Cliente no encontrado"}), 404
    return jsonify(c.to_dict())

#ruta para agregar un cliente
@admin_clientes_bp.route("/admin/clientes", methods=["POST"])
def post_cliente():
    data = request.get_json()

    if not data:
        return jsonify({"error": "Datos JSON requeridos"}), 400

    try:
        cliente = crear_cliente_con_documento(data)

        return jsonify({
            "cliente": cliente.to_dict(),
            "message": "Cliente y documentos creados exitosamente"
        }), 201

    except Exception as e:
        return jsonify({"error": str(e)}), 400

# Ruta para actualizar/editar los campos de un cliente

@admin_clientes_bp.route("/admin/clientes/<int:id>", methods=["PUT"])
def put_cliente(id):
    data = request.get_json()

    if not data:
        return jsonify({"error": "Datos JSON requeridos"}), 400

    try:
        # 1. Primero actualiza los campos del cliente
        cliente_actualizado = actualizar_cliente(id, data)

        if not cliente_actualizado:
            return jsonify({"error": "Cliente no encontrado"}), 404

        # 2. Luego procesa los DOCUMENTOS
        if "documentos" in data:
            documentos = data["documentos"]

            actualizar_documento(id, documentos)

        return jsonify({
            "message": "Cliente y documentos actualizados correctamente",
            "cliente": cliente_actualizado.to_dict()
        }), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 400


#Ruta para eliminar un registro de la tabla clientes, actualmente por id, 
#buscar por cedula(unico) y eliminar ese id asociado a la cedula
@admin_clientes_bp.route("/admin/clientes/<int:id>", methods=["DELETE"])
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

    return jsonify({
        "message": "Cliente eliminado exitosamente", }

    ), 200

# Ruta para subir un archivo PDF
@admin_clientes_bp.route("/admin/clientes/subir_pdf", methods=["POST"])
def subir_pdf():
    if "archivo" not in request.files:
        return jsonify({"error": "No se envió ningún archivo"}), 400

    archivo = request.files["archivo"]
    if archivo.filename == "":
        return jsonify({"error": "Archivo sin nombre"}), 400

    # Validar extensión
    if not archivo.filename.lower().endswith(".pdf"):
        return jsonify({"error": "Solo se permiten archivos PDF"}), 400

    # Crear carpeta si no existe
    carpeta = current_app.config["CARGA_DOCUMENTOS"]
    os.makedirs(carpeta, exist_ok=True)

    # Guardar archivo con nombre seguro
    nombre_seguro = secure_filename(archivo.filename)
    ruta_archivo = os.path.join(carpeta, nombre_seguro)
    archivo.save(ruta_archivo)

    # Retornar ruta relativa
    return jsonify({
        "mensaje": "Archivo subido correctamente",
        "archivo_pdf": nombre_seguro
    }), 200


# Ruta para servir archivos PDF 
@admin_clientes_bp.route('/admin/cargas/<nombre_archivo>')
def servir_pdf(nombre_archivo):
    carpeta = current_app.config['CARGA_DOCUMENTOS']
    return send_from_directory(carpeta, nombre_archivo)