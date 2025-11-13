#Configuración de la app y BD
from datetime import timedelta
import os

BASE_DIR = os.path.abspath(os.path.dirname(__file__))
BD_DIR = os.path.join(BASE_DIR, "bd")  # Carpeta BD dentro del proyecto
CARGA_DOCUMENTOS = os.path.join(BASE_DIR, "cargas")


# Crear la carpeta BD si no existe
if not os.path.exists(BD_DIR):
    os.makedirs(BD_DIR)

class Config:
    JWT_SECRET_KEY = "f46a711c2090b92a6d0d6ae960e60fe47e56a5a670f5329aba22263117a358d1"
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(minutes=30)

    #SECRET_KEY = "supersecretkey"
    SQLALCHEMY_DATABASE_URI = f"sqlite:///{os.path.join(BD_DIR, 'database.db')}"
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    
    
#GUARDAR LOS ARCHIVOS PDF EN UNA RUTA
    CARGA_DOCUMENTOS = os.path.join(os.getcwd(), "cargas", "documentos")
    MAX_CONTENT_LENGTH = 16 * 1024 * 1024  # límite: 16 MB por archivo
