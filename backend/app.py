from flask import Flask
from config import Config
from vista.vista_inicio import inicio_bp
from flask_cors import CORS
from modelo import db


def create_app():
  
    app = Flask(__name__)
    CORS(app)

    app.config.from_object(Config)

    db.init_app(app)

    with app.app_context():
        db.create_all()
    # Registrar blueprints

    app.register_blueprint(inicio_bp)  # inicio de la aplicacion
    return app

if __name__ == "__main__":
    app = create_app()
    app.run(debug=True)
