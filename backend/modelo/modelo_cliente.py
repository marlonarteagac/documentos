from . import db

class Cliente(db.Model):
    __tablename__ = "clientes"
    id = db.Column(db.Integer, primary_key=True)
    nombre = db.Column(db.String(100), nullable=False)
    apellido = db.Column(db.String(100), nullable=False)
    correo = db.Column(db.String(100), nullable=False)
    telefono = db.Column(db.String(100), nullable=False)
    cargo = db.Column(db.String(100), nullable=False)
    area = db.Column(db.String(100), nullable=False)


    # Relación con documentos
    documentos = db.relationship("Documento", backref="cliente", cascade="all, delete-orphan")
