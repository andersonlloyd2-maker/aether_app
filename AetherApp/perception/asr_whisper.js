// perception/asr_whisper.js — Whisper.cpp controller (Windows)
// This module expects a whisper.exe (or main.exe) and model file path in config.
// If not available, it falls back to no-op and you can simulate via UI "Sim ASR".

const { spawn } = require('child_process');
const fs = require('fs');

function exists(p){ try{ fs.accessSync(p); return true; }catch{ return false; } }

function startTranscribe({ binPath, modelPath, wavPath }, onText){
  if (!exists(binPath) || !exists(modelPath) || !exists(wavPath)) {
    console.warn('[asr] missing binary/model/wav — noop');
    return { stop: ()=>{} };
  }
  const proc = spawn(binPath, ['-m', modelPath, '-f', wavPath, '-nt']);
  proc.stdout.on('data', (buf) => {
    const t = buf.toString('utf8');
    const m = t.match(/result: (.*)$/m);
    if (m) onText(m[1]);
  });
  proc.stderr.on('data', (d)=>{});
  return { stop: ()=>proc.kill() };
}

module.exports = { startTranscribe };
