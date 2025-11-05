from . import db

class Area(db.Model):
    __tablename__ = "areas"

    id = db.Column(db.Integer, primary_key=True)
    nombre = db.Column(db.String(100), unique=True, nullable=False)

    # relación con cargos (no se usa aquí, se declara en Cargo)
    cargos = db.relationship('Cargo', backref='area', lazy=True)

    def to_dict(self):
        return {
            "id": self.id,
            "nombre": self.nombre
        }
