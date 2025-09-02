
WHISPER_MODE = True

def whisper(text):
    if WHISPER_MODE:
        return text.lower()
    return text
