from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import time

def enviar_whatsapp(telefono, mensaje):

    chrome_profile_path = "/home/berserk95/.config/google-chrome/Profile 2"

    options = Options()
    options.add_argument(f"user-data-dir={chrome_profile_path}")

    driver = webdriver.Chrome(options=options)

    driver.get(f"https://web.whatsapp.com/send?phone={telefono}&text={mensaje}")

    # Esperar a que cargue el cuadro de mensaje
    try:
        chat_box = WebDriverWait(driver, 20).until(
            EC.presence_of_element_located((
                By.XPATH, "//div[@contenteditable='true' and @data-tab='6']"
            ))
        )
    except:
        chat_box = WebDriverWait(driver, 20).until(
            EC.presence_of_element_located((
                By.XPATH, "//div[@contenteditable='true' and @data-tab='10']"
            ))
        )

    chat_box.send_keys(Keys.ENTER)
    print("✅ Mensaje enviado sin volver a escanear QR")

    time.sleep(5)
    driver.quit()

    return f"Mensaje enviado a {telefono}"
