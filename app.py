from flask import Flask
from config import Config

from vista.vista_inicio_ruta import inicio_bp

def create_app():
    app = Flask(__name__)


    # Registrar blueprints

    app.register_blueprint(inicio_bp)  # inicio de la aplicacion
    return app

if __name__ == "__main__":
    app = create_app()
    app.run(debug=True)
