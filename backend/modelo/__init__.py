from flask_sqlalchemy import SQLAlchemy
# Inicializamos SQLAlchemy
db = SQLAlchemy()

# Importamos los modelos DESPUÉS de inicializar db
from .modelo_cliente import Cliente
from .modelo_documento import Documento 
from .modelo_usuario import Usuario 
from .modelo_area import Area
from .modelo_cargo import Cargo