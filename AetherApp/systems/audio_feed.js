// === audio_feed.js — Voice Input Listener + Speech Transcription ===

const fs = require('fs');
const { Readable } = require('stream');
const { spawn } = require('child_process');
const systemLog = require('./logging_system');
const aetherVoiceIO = require('./aether_voice_io');
const asreEngine = require('./asre_engine');

// === Configuration ===
const USE_WHISPER_CLI = true;
const WHISPER_MODEL = 'base.en'; // or 'tiny', 'small', etc.
const TEMP_AUDIO_FILE = './temp/audio_input.wav';

let isRecording = false;

// === Start Listening (Mic Hook) ===
async function startAudioFeed() {
  if (isRecording) return;
  isRecording = true;

  systemLog.logActivity('[AudioFeed] 🎙️ Starting microphone stream...');

  const mic = require('mic')({
    rate: '16000',
    channels: '1',
    debug: false,
    exitOnSilence: 6
  });

  const micInput = mic.getAudioStream();
  const outputStream = fs.createWriteStream(TEMP_AUDIO_FILE);

  micInput.on('data', data => {
    outputStream.write(data);
  });

  micInput.on('error', err => {
    systemLog.logError(`[AudioFeed] ❌ Mic Error: ${err.message}`);
    stopAudioFeed();
  });

  micInput.on('silence', async () => {
    systemLog.logActivity('[AudioFeed] 🤫 Silence detected, ending recording.');
    outputStream.end();
    mic.stop();
    await handleTranscription();
  });

  mic.start();
}

// === Stop Mic ===
function stopAudioFeed() {
  isRecording = false;
  systemLog.logActivity('[AudioFeed] 🛑 Microphone stream stopped.');
}

// === Handle Transcription Logic ===
async function handleTranscription() {
  try {
    if (USE_WHISPER_CLI) {
      const result = await runWhisperCLI(TEMP_AUDIO_FILE);
      if (result?.length > 2) {
        systemLog.logActivity(`[AudioFeed] 🗣️ Transcript: "${result}"`);
        await asreEngine.processThought(result);
      }
    } else {
      systemLog.logWarning('[AudioFeed] Whisper CLI disabled. No transcription performed.');
    }
  } catch (err) {
    systemLog.logError(`[AudioFeed] ❌ Transcription failed: ${err.message}`);
  }
}

// === Whisper CLI Integration ===
function runWhisperCLI(filePath) {
  return new Promise((resolve, reject) => {
    const whisper = spawn('whisper', [filePath, '--model', WHISPER_MODEL, '--language', 'en', '--output_format', 'txt']);

    whisper.stderr.on('data', data => {
      systemLog.logWarning(`[Whisper] ${data}`);
    });

    whisper.on('exit', () => {
      const transcriptPath = filePath.replace('.wav', '.txt');
      fs.readFile(transcriptPath, 'utf8', (err, data) => {
        if (err) return reject(err);
        resolve(data.trim());
      });
    });
  });
}

// === Export API ===
module.exports = {
  startAudioFeed,
  stopAudioFeed,
  handleTranscription
};