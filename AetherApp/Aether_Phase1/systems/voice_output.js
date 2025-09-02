// systems/voice_output.js — simple queue; replace with real TTS later
let winRef = null;
const q = [];
let busy = false;

function flush(){
  if (busy || q.length === 0) return;
  busy = true;
  const text = q.shift();
  try { winRef?.webContents.send('voice', { say: text }); } catch{}
  setTimeout(() => { busy = false; flush(); }, Math.max(300, text.length * 15));
}

module.exports = {
  init({ win }){ winRef = win; },
  enqueue(text){ q.push(text); flush(); }
};
