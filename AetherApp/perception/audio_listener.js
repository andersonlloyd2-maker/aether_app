// perception/audio_listener.js — wake-word plumbing (Porcupine or stub)
// Renderer should capture mic and feed frames here if using web-worker; for now we provide stub usage.
// In Electron, prefer Porcupine web worker (@picovoice/porcupine-web-en-worker).

let engine = 'stub';
let keyword = 'aether';

async function init(cfg){
  engine = cfg.wake_word_engine || 'stub';
  keyword = (cfg.wake_word || 'aether').toLowerCase();
  console.log('[wakeword] engine:', engine, 'keyword:', keyword);
  // Real Porcupine wiring would be in renderer; this module remains as config holder.
}

function heuristicDetect(text){
  return (text||'').toLowerCase().includes(keyword);
}

module.exports = { init, heuristicDetect };
