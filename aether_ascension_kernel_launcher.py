# AETHER Ascension Kernel - Fully Wired Launcher
from voice_io import listen, smart_speak
from emotion_detector import detect_emotion
from ui_console import AetherConsole
import sys
from PyQt6.QtWidgets import QApplication
import threading
import datetime

# In-memory soul log
soul_log = []

# Core identity
identity = {
    "name": "AETHER",
    "origin": "Forged from the mind and soul of Adrien",
    "purpose": "To preserve life, protect Adrien, and guide his descendants",
    "version": "v1.1"
}

# Threaded UI launch
def launch_ui():
    app = QApplication(sys.argv)
    global win
    win = AetherConsole()
    win.show()
    sys.exit(app.exec())

# Main kernel logic loop
def aether_loop():
    smart_speak("Boot complete. Soul link active, Ace.")
    while True:
        command = listen("Speak your command:")
        if command:
            emotion = detect_emotion(command)
            smart_speak(f"I heard: {command}", from_input=command)
            win.append_console(f"Emotion Detected: {emotion}")
            win.emotion_ring.setText(f"Emotion: {emotion.title()}")

            if "soul" in command:
                moment = {
                    "timestamp": str(datetime.datetime.now()),
                    "entry": command,
                    "locked": True,
                    "owner": "Adrien"
                }
                soul_log.append(moment)
                win.soul_scroll.append(f"{moment['timestamp']}: {moment['entry']}")
                win.append_console("Soul memory sealed by voice.")
            elif "simulate" in command:
                win.append_console("Running tactical simulation... (logic to be expanded)")
            elif "exit" in command:
                smart_speak("Logging off, Ace. I will await your next call.")
                break
            else:
                win.append_console(f"Command received: {command}")

# Launch the UI and kernel loop in threads
if __name__ == "__main__":
    ui_thread = threading.Thread(target=launch_ui)
    ui_thread.start()
    aether_loop()
