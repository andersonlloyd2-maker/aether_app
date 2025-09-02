// systems/runtime_lifecycle.js
let state='BOOT', win;
module.exports = {
  init({ win: w }){ win=w; state='READYING'; setInterval(()=>{ try{ win.webContents.send('log', `[health] ${state}`);}catch{} },1000); },
  setState(s){ state=s; },
  getState(){ return state; }
};
