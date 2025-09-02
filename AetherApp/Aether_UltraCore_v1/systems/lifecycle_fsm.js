// systems/lifecycle_fsm.js — BOOT → READY → INTERACTIVE; heartbeat
let state = 'BOOT', bus, win;
module.exports = {
  init({ bus: b, win: w }){
    bus = b; win = w; state = 'READYING';
    setInterval(()=>{ try { win?.webContents.send('log', `[health] ${state}`);} catch{} }, 1000);
  },
  set(s){ state = s; },
  get(){ return state; }
};
