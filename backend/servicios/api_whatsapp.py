import requests 

TOKEN = "EAANwn29BvOwBPppYhvLEx2RJZAYi6sZAOras9js8KSz2cvUQSlAgSUJa1ldMzHQTnHq8o4SeTbNw7ZCNUqvZBEfB8ZBiGz1DcYzMO4DYeWruM4iAYyPQeKtGp8aCzc4OxZAkDKjw6309L2VTUFnFFbuWZAGO6HsoZA5NoWyh30rBRQ8oH5Ev6yU2TnvVOINZBVDzSvCI8kZC68qZBLtwFDmRk8bXBaU4VQfG0415PI7hMB7ZBN0XEtJlt8uoRdq9UCMhuAZDZD"
PHONE_NUMBER_ID = "791421414056118"
URL = f"https://graph.facebook.com/v22.0/{PHONE_NUMBER_ID}/messages"

def enviar_whatsapp(mensaje, numero):
    """Enviar mensaje de texto por WhatsApp"""
    headers = {
        "Authorization": f"Bearer {TOKEN}",
        "Content-Type": "application/json"
    }
    data = {
        "messaging_product": "whatsapp",
        "to": f"57{numero}",  # Ojo: sin el +, tal como lo usaste en cURL
        "type": "template",
        "template": {
            "name": "hello_world",  # Nombre de la plantilla aprobada
            "language": {"code": "en_US"}
        }
    }
    response = requests.post(URL, headers=headers, json=data)
    return response.json()
