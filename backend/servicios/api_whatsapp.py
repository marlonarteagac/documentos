import requests 

TOKEN = "EAANwn29BvOwBPtsKp83ve9EFE2YlaORxq9iRj88PFtxMZAQ7jMHVmUl6EtZARs4KjZAcPZA8JDlkH01EGT7xcWwfsaFg9ZAg9OCQgdUyuyfi78jyBUFU7lXZA2W0NVsc5lZC04ZB3Lp0Nsg0Uns3FO0ZA9w3ZA12ZAc8vZAZBnT8jDrLZAOVBzkIJl6ZBXbUVyA0nfWHo5N6FuoQWZAmApJAv7FT6bluLUzVXYZAJSOgNAAiea152hgIo55ZCwPVQgYDlir33DeAZDZD"
PHONE_NUMBER_ID = "791421414056118"
URL = f"https://graph.facebook.com/v22.0/{PHONE_NUMBER_ID}/messages"

def enviar_whatsapp(numero):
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
