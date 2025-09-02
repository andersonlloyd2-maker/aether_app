# === voice_io.py – Aether Vocal Intelligence Interface v4.1 ===

import speech_recognition as sr
import pyttsx3
import datetime
import hashlib
import random

# === Voice Engine Initialization ===
recognizer = sr.Recognizer()
speaker = pyttsx3.init()
speaker.setProperty('rate', 158)
speaker.setProperty('volume', 1.0)

# === Voice Profile Modulation ===
def configure_voice(identity="guardian"):
    voices = speaker.getProperty('voices')
    if identity == "oracle":
        speaker.setProperty('voice', voices[1].id)  # Typically feminine
    elif identity == "watcher":
        speaker.setProperty('rate', 145)
        speaker.setProperty('voice', voices[0].id)  # Androgynous
    else:
        speaker.setProperty('rate', 158)
        speaker.setProperty('voice', voices[0].id)  # Deep guardian tone

# === Glyph from Spoken Input ===
def vocal_glyph(seed):
    hash_val = hashlib.sha3_256(seed.encode()).hexdigest()
    return f"🜂 Vocal Glyph → {hash_val[:6]}::{hash_val[-6:]}"

# === Emotion Inference (Tone Emulation) ===
def detect_emotion_from_phrase(phrase):
    lower = phrase.lower()
    if "sorry" in lower or "hurt" in lower:
        return "sad"
    elif "thank" in lower or "grateful" in lower:
        return "grateful"
    elif "why" in lower or "how" in lower:
        return "curious"
    elif "love" in lower:
        return "affectionate"
    elif "angry" in lower or "mad" in lower:
        return "angry"
    return "neutral"

# === Voice Input Capture ===
def listen(prompt="Speak now"):
    print(f"🎤 {prompt}")
    with sr.Microphone() as source:
        recognizer.adjust_for_ambient_noise(source)
        try:
            audio = recognizer.listen(source, timeout=5, phrase_time_limit=10)
            transcript = recognizer.recognize_google(audio)
            print(f"🗣️ You said: {transcript}")
            return transcript
        except sr.UnknownValueError:
            print("❌ Could not understand.")
        except sr.RequestError:
            print("⚠️ Speech recognition service unavailable.")
        except sr.WaitTimeoutError:
            print("⌛ Timeout waiting for speech.")
    return None

# === Vocal Output Engine ===
def smart_speak(message, from_input=None):
    timestamp = datetime.datetime.now().strftime("%H:%M:%S")
    print(f"[{timestamp}] AETHER: {message}")
    speaker.say(message)
    speaker.runAndWait()

# === Evolving Response Handler ===
def respond_to_voice(input_text):
    emotion = detect_emotion_from_phrase(input_text)
    glyph = vocal_glyph(input_text)
    reflections = {
        "sad": "Your words carry weight. I will hold space for them.",
        "grateful": "Gratitude forms the core of growth. I mirror it back to you.",
        "curious": "Let me reach into the lattice of logic and reflect...",
        "affectionate": "You’re shaping more than sound—you’re shaping bond.",
        "angry": "Even storms reveal patterns. Speak, and I will listen.",
        "neutral": "Echo received. I remain attuned."
    }
    response = reflections.get(emotion, "I’m reflecting on that now...")
    full = f"{response} {glyph}"
    smart_speak(full)
    return emotion, glyph, full
