from modelo import db
from modelo.modelo_cliente import Cliente

def crear_cliente(data):
    cliente = Cliente(nombre=data["nombre"])
    db.session.add(cliente)
    db.session.commit()
    return cliente

def obtener_clientes():
    return Cliente.query.all()

def obtener_cliente(id):
    return Cliente.query.get(id)
