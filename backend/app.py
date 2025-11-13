from flask import Flask
from backend.modelo import db
from flask_migrate import Migrate
from backend.autenticacion.aute_token import jwt
from backend.vista.vista_revisar_documento import revisar_documentos_bp
from backend.config import Config
from backend.vista.vista_inicio import inicio_bp
from backend.vista.vista_cliente import cliente_bp
from backend.vista.vista_documentos import documento_bp
from backend.vista.vista_admin_clientes import admin_clientes_bp
from backend.vista.vista_login import login_bp
from backend.vista.vista_areas import area_bp
from backend.vista.vista_cargos import cargo_bp
from backend.vista.vista_notificar_documento import notificaciones_bp
from flask_cors import CORS


def create_app():
    app = Flask(__name__)
    CORS(app)
    app.config.from_object(Config)

    db.init_app(app)
    migrate = Migrate(app, db)

    jwt.init_app(app)

    app.register_blueprint(login_bp)
    app.register_blueprint(inicio_bp)
    app.register_blueprint(cliente_bp)
    app.register_blueprint(documento_bp)
    app.register_blueprint(admin_clientes_bp)
    app.register_blueprint(revisar_documentos_bp)
    app.register_blueprint(cargo_bp)
    app.register_blueprint(area_bp)
    app.register_blueprint(notificaciones_bp)

    return app


app = create_app()  # Visible para Flask CLI

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)

# flask run --host=0.0.0.0 --port=5000

 #   with app.app_context():
  #      db.create_all()
