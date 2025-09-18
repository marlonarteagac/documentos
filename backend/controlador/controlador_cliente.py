from modelo import db
from modelo.modelo_cliente import Cliente

def crear_cliente(data):

    campos_requeridos = ['cedula','nombre', 'apellido', 'correo', 'telefono', 'cargo', 'area']
    for campo in campos_requeridos:
        if campo not in data:
            raise ValueError(f"Campo requerido faltante: {campo}")

    cliente = Cliente(
        cedula=data["cedula"],
        nombre=data["nombre"],
        apellido=data["apellido"],
        correo=data["correo"],
        telefono=data["telefono"],
        cargo=data["cargo"],
        area=data["area"]
    )
    
    db.session.add(cliente)
    db.session.commit()
    
    return cliente
def obtener_clientes():
    return Cliente.query.all()

def obtener_cliente(id):
    return Cliente.query.get(id)


def actualizar_cliente(id, data):
    cliente = Cliente.query.get(id)
    if not cliente:
        return None
    if "cedula" in data:
        cliente.cedula = data["cedula"]
    if "nombre" in data:
        cliente.nombre = data["nombre"]
    if "apellido" in data:
        cliente.apellido = data["apellido"]
    if "correo" in data:
        cliente.correo = data["correo"]
    if "telefono" in data:
        cliente.telefono = data["telefono"]
    if "cargo" in data:
        cliente.cargo = data["cargo"]
    if "area" in data:
        cliente.area = data["area"]

    db.session.commit()
    return cliente

#Eliminar cliente con id PUT
def eliminar_cliente(id):
    cliente = Cliente.query.get(id)
    if not cliente:
        return None

    db.session.delete(cliente)
    db.session.commit()
    
    return cliente