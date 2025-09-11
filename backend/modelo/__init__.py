from flask_sqlalchemy import SQLAlchemy

# Inicializamos SQLAlchemy (sin app todavía, se hace en app.py)
db = SQLAlchemy()

# Importamos los modelos para que SQLAlchemy los registre
from .modelo_cliente import Cliente

