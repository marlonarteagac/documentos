from flask import Blueprint, jsonify
from backend.modelo.modelo_area import Area
area_bp = Blueprint("area_bp", __name__)

@area_bp.route("/areas", methods=["GET"])
def obtener_areas():
    areas = Area.query.all()
    return jsonify([a.to_dict() for a in areas])
