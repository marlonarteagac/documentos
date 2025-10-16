import requests
import json

def enviar_whatsapp(telefono, mensaje):
    url = "http://localhost:8080/message/sendText/mensajes_whatsapp"

    payload = {
        "number": str(telefono).strip(),
        "text": str(mensaje).strip()
    }

    headers = {
        "Content-Type": "application/json",
        "apikey": "123456"
    }

    print("DEBUG Payload que se enviará:")
    print(json.dumps(payload, indent=2))

    try:
        response = requests.post(url, json=payload, headers=headers)
        print(f"Respuesta cruda: {response.text}")
        if response.status_code == 200:
            print("✅ Mensaje enviado correctamente")
        else:
            print(f"❌ Error {response.status_code}: {response.text}")
    except Exception as e:
        print("⚠️ Error al conectar con la API:", e)
