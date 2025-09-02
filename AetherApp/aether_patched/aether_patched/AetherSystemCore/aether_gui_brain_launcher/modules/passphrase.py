
AUTHORIZED_PHRASE = "awaken protocol"

def verify_access(text):
    return AUTHORIZED_PHRASE in text.lower()
