// systems/runtime_lifecycle.js — FSM + heartbeat
let state = 'BOOT', winRef;
function broadcast(ch, data){ try { winRef?.webContents.send(ch, data); } catch{} }
module.exports = {
  init({ win }){ winRef = win; state = 'READYING'; setInterval(()=>broadcast('health',{ts:Date.now(),state}), 1000); },
  setState(s){ state = s; broadcast('lifecycle', s); },
  getState(){ return state; },
};
