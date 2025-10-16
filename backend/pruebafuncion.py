
from servicios.notificacion_whatsapp import enviar_whatsapp

# Prueba de envío
telefono = "573146133891"
mensaje = "pruebe con nequi el otro mes, enviado desde python"

enviar_whatsapp(telefono, mensaje)
