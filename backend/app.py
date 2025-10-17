from flask import Flask
from vista.vista_revisar_documento import revisar_documentos_bp
from config import Config
from vista.vista_inicio import inicio_bp
from vista.vista_cliente import cliente_bp
from vista.vista_documentos import documento_bp
from vista.vista_inicio import inicio_bp
from vista.vista_admin_clientes import admin_clientes_bp
from vista.vista_login import login_bp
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
    app.register_blueprint(login_bp)  # autenticacion de la aplicación
    app.register_blueprint(inicio_bp)  # inicio de la aplicacion
    app.register_blueprint(cliente_bp)  # clientes
    app.register_blueprint(documento_bp)  # docuementos
    app.register_blueprint(admin_clientes_bp) #admin para clientes
    app.register_blueprint(revisar_documentos_bp)  # documentos vencidos

    return app


if __name__ == "__main__":
    app = create_app()
    app.run(host="0.0.0.0", port=5000, debug=True)

#flask run --host=0.0.0.0 --port=5000