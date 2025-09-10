from flask import Flask
from config import Config
from vista.vista_inicio_ruta import inicio_bp
from flask_cors import CORS

def create_app():
  
    app = Flask(__name__)
    CORS(app)

    # Registrar blueprints

    app.register_blueprint(inicio_bp)  # inicio de la aplicacion
    return app

if __name__ == "__main__":
    app = create_app()
    app.run(debug=True)
