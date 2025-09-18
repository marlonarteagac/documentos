from . import db

class Cliente(db.Model):
    __tablename__ = "clientes"
    
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    cedula = db.Column(db.String(20), unique=True, nullable=False)
    nombre = db.Column(db.String(100), nullable=False)
    apellido = db.Column(db.String(100), nullable=False)
    correo = db.Column(db.String(100), nullable=False)
    telefono = db.Column(db.String(100), nullable=False)
    cargo = db.Column(db.String(100), nullable=False)
    area = db.Column(db.String(100), nullable=False)

    
    documentos = db.relationship("Documento", backref="cliente_rel", cascade="all, delete-orphan", lazy=True)
    
    def to_dict(self, include_documentos=True):
        data = {
            "id": self.id,
            "cedula": self.cedula,
            "nombre": self.nombre,
            "apellido": self.apellido,
            "correo": self.correo,
            "telefono": self.telefono,
            "cargo": self.cargo,
            "area": self.area,
        }
        if include_documentos:
            data["documentos"] = [d.to_dict() for d in self.documentos]
        return data