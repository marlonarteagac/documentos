from . import db
from werkzeug.security import generate_password_hash, check_password_hash

class Usuario(db.Model):
    __tablename__ = "usuarios"

    id = db.Column(db.Integer, primary_key=True)
    usuario = db.Column(db.String(100), nullable=False)
    password = db.Column(db.String(255), nullable=False)  # <-se guarda el hash
    rol = db.Column(db.String(20), nullable=False, default="usuario")


    def check_password(self, password_input):
        # Comparación directa sin hash
        return self.password == password_input

    def to_dict(self):
        return {
            "id": self.id,
            "usuario": self.usuario,
            "rol": self.rol
        }
