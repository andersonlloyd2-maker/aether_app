
const recorder = require('node-record-lpcm16');

module.exports = {
  init: () => {
    console.log('[audio_feed] Microphone listening...');
    recorder.start({ sampleRate: 16000 }).on('data', (data) => {
      console.log('[audio_feed] Audio chunk:', data.length);
    });
  }
};
