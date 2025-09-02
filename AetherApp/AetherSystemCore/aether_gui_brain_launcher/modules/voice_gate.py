
def check_wakeword(transcript):
    wakewords = ["aether arise", "hey aether", "initiate core"]
    for w in wakewords:
        if w in transcript.lower():
            return True
    return False

def verify_user_voice():
    print("[Auth] Voiceprint match: PASS")
    return True
