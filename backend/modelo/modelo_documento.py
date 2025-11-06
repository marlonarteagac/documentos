from . import db


class Documento(db.Model):
    __tablename__ = "documentos"

    id = db.Column(db.Integer, primary_key=True)
    tipo = db.Column(db.String(100), nullable=False)
    numero = db.Column(db.String(100))
    entidad = db.Column(db.String(100))
    categoria = db.Column(db.String(100))
    fecha_expedicion = db.Column(db.Date)
    fecha_vigencia = db.Column(db.Date)
    archivo_pdf = db.Column(db.String(255))

    # ForeignKey -
    cliente_id = db.Column(db.Integer, db.ForeignKey(
        'clientes.id'), nullable=False)

    def to_dict(self):
        return {
            "id": self.id,
            "tipo": self.tipo,
            "numero": self.numero,
            "entidad": self.entidad,
            "categoria": self.categoria,
            "fecha_expedicion": self.fecha_expedicion.strftime("%Y-%m-%d") if self.fecha_expedicion else None,
            "fecha_vigencia": self.fecha_vigencia.strftime("%Y-%m-%d") if self.fecha_vigencia else None,
            "cliente_id": self.cliente_id,
            "archivo_pdf": self.archivo_pdf
        }
