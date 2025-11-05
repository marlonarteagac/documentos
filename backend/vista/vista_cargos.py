from flask import Blueprint, jsonify
from backend.modelo.modelo_cargo import Cargo

cargo_bp = Blueprint("cargos_bp", __name__)

@cargo_bp.route("/cargos", methods=["GET"])
def obtener_cargos():
    cargos = Cargo.query.all()
    return jsonify([a.to_dict() for a in cargos])

@cargo_bp.route("/cargos/area/<int:area_id>", methods=["GET"])
def obtener_cargos_por_area(area_id):
    cargos = Cargo.query.filter_by(area_id=area_id).all()
    return jsonify([c.to_dict() for c in cargos])