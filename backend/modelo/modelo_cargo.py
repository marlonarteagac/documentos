from . import db

class Cargo(db.Model):
    __tablename__ = "cargos"

    id = db.Column(db.Integer, primary_key=True)
    nombre = db.Column(db.String(100), nullable=False)

    # llave foranea que relaciona con area.id
    area_id = db.Column(db.Integer, db.ForeignKey('areas.id'), nullable=False)

    def to_dict(self):
        return {
            "id": self.id,
            "nombre": self.nombre,
            "area_id": self.area_id,
            "area": self.area.nombre if self.area else None
        }
