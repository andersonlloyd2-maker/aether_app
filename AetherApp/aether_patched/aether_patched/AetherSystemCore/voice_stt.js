// File: AetherSystemCore/voice_stt.js
const record = require('node-record-lpcm16');
const speech = require('@google-cloud/speech');
const client = new speech.SpeechClient();

module.exports = {
  listen: async (callback) => {
    console.log('[Voice I/O] STT: Starting microphone capture…');

    const request = {
      config: {
        encoding: 'LINEAR16',
        sampleRateHertz: 16000,
        languageCode: 'en-US',
        profanityFilter: false,
      },
      interimResults: false
    };

    const recognizeStream = client
      .streamingRecognize(request)
      .on('error', (err) => {
        console.error('[Voice I/O] STT stream error:', err);
      })
      .on('data', (data) => {
        if (data.results[0] && data.results[0].alternatives[0]) {
          const transcript = data.results[0].alternatives[0].transcript;
          console.log('[Voice I/O] STT transcript:', transcript);
          callback(transcript);
        } else {
          console.log('[Voice I/O] STT: no transcription received.');
        }
      });

    record
      .start({
        sampleRateHertz: 16000,
        threshold: 0,
        recordProgram: 'rec',
      })
      .on('error', (err) => {
        console.error('[Voice I/O] Mic error:', err);
      })
      .pipe(recognizeStream);

    setTimeout(() => {
      record.stop();
    }, 5000);
  },
  init: () => {
    console.log('[Voice I/O] STT module initialized.');
  }
};
