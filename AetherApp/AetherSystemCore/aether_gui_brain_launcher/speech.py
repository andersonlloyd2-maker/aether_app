
import asyncio
import pyttsx3

engine = pyttsx3.init()
engine.setProperty('rate', 160)

async def speak_response(text):
    print(f"[AETHER] → {text}")
    engine.say(text)
    engine.runAndWait()
