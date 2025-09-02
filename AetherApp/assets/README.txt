# Assets & Binaries (Phase 6.1)

This pack ships **placeholders** for Porcupine and Whisper.
To enable full voice stack offline:

## Porcupine (wake word)
1) `npm i @picovoice/porcupine-web-en-worker`
2) Put your keyword file at `assets/aether.ppn`
3) Add to `config/llm.json`:
{
  "wake_word_engine": "porcupine",
  "wake_word": "aether",
  "porcupine_access_key": "YOUR_KEY",
  "porcupine_keyword_path": "assets/aether.ppn"
}

## Whisper.cpp (Windows)
Run `scripts\fetch_whisper.ps1` in PowerShell to download a release and the `ggml-base.en.bin` model.
Update `config/llm.json` with:
{
  "whisper_bin": "bin\whisper.exe",
  "whisper_model": "bin\ggml-base.en.bin"
}
