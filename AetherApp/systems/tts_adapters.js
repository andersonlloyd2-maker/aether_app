// systems/tts_adapters.js
let win, trace, cfg;
module.exports = {
  init({ win: w, trace: t, configStore: c }){ win=w; trace=t; cfg=c; },
  say(text){
    // Renderer will perform speech synthesis; we just forward
    try { win?.webContents.send('voice', { say: text }); trace?.event('tts.say', { textLen: text.length }); } catch {}
  }
};
