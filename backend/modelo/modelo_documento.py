from . import db
from datetime import date

class Documento(db.Model):
    __tablename__ = "documentos"
    id = db.Column(db.Integer, primary_key=True)
    tipo = db.Column(db.String(50), nullable=False)  # SOAT, Tecnomecanica, Licencia
    numero = db.Column(db.String(100), nullable=False)
    entidad = db.Column(db.String(100), nullable=True)  # aseguradora, CDA, etc.
    categoria = db.Column(db.String(10), nullable=True) # solo para licencia
    fecha_expedicion = db.Column(db.Date, nullable=False)
    fecha_vigencia = db.Column(db.Date, nullable=False)

    cliente_id = db.Column(db.Integer, db.ForeignKey("clientes.id"), nullable=False)
    # Método de utilidad en el modelo
    def esta_vencido(self):
        return date.today() > self.fecha_vigencia
