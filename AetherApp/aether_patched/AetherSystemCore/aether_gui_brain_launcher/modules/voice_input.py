
import speech_recognition as sr

def listen_and_return():
    recognizer = sr.Recognizer()
    mic = sr.Microphone()
    with mic as source:
        print("Listening...")
        audio = recognizer.listen(source)
    try:
        return recognizer.recognize_google(audio)
    except sr.UnknownValueError:
        return "[Unrecognized Speech]"
    except sr.RequestError:
        return "[Speech API unavailable]"
