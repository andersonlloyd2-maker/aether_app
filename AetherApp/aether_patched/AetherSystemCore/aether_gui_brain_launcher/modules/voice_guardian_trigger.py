
def trigger_guardian_by_voice(transcript):
    keywords = ["guardian shield", "aether protect", "initiate failsafe"]
    for key in keywords:
        if key in transcript.lower():
            print("🛡 Guardian mode triggered via voice.")
            return True
    return False
