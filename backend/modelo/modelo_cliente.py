from . import db

class Cliente(db.Model):
    __tablename__ = "clientes"

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    cedula = db.Column(db.String(20), unique=True, nullable=False)
    nombre = db.Column(db.String(100), nullable=False)
    apellido = db.Column(db.String(100), nullable=False)
    correo = db.Column(db.String(100), nullable=False)
    telefono = db.Column(db.String(100), nullable=False)

    # Relaciones con area y carg
    area_id = db.Column(db.Integer, db.ForeignKey("areas.id"), nullable=False)
    cargo_id = db.Column(db.Integer, db.ForeignKey("cargos.id"), nullable=False)

    area_rel = db.relationship("Area", backref="clientes", lazy=True)
    cargo_rel = db.relationship("Cargo", backref="clientes", lazy=True)

    documentos = db.relationship(
        "Documento",
        backref="cliente_rel",
        cascade="all, delete-orphan",
        lazy=True
    )

    def to_dict(self, documentos=True):
        data = {
            "id": self.id,
            "cedula": self.cedula,
            "nombre": self.nombre,
            "apellido": self.apellido,
            "correo": self.correo,
            "telefono": self.telefono,
            "area_id": self.area_id,
            "cargo_id": self.cargo_id,
            "area": self.area_rel.nombre if self.area_rel else None,
            "cargo": self.cargo_rel.nombre if self.cargo_rel else None,
        }
        if documentos:
            data["documentos"] = [d.to_dict() for d in self.documentos]
        return data
