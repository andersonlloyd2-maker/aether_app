import whisper
import sys

if len(sys.argv) < 2:
    print("Usage: python whisper_live.py <audio_file.wav>")
    sys.exit(1)

model = whisper.load_model("base")
result = model.transcribe(sys.argv[1])
print(result['text'])
