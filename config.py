#Configuración de la app y BD
import os

BASE_DIR = os.path.abspath(os.path.dirname(__file__))
BD_DIR = os.path.join(BASE_DIR, "bd")  # Carpeta BD dentro del proyecto

# Crear la carpeta BD si no existe
if not os.path.exists(BD_DIR):
    os.makedirs(BD_DIR)

class Config:
    SECRET_KEY = "supersecretkey"
    SQLALCHEMY_DATABASE_URI = f"sqlite:///{os.path.join(BD_DIR, 'database.db')}"
    SQLALCHEMY_TRACK_MODIFICATIONS = False

