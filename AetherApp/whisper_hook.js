const { spawn } = require('child_process');
function transcribeAudio(filePath) {
  console.log('[Whisper] Decoding voice input from:', filePath);
  const whisper = spawn('python', ['whisper_decode.py', filePath]);
  whisper.stdout.on('data', data => {
    console.log('[Whisper] Transcript:', data.toString());
  });
}
module.exports = { transcribeAudio };