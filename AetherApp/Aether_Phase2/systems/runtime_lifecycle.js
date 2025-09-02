// systems/runtime_lifecycle.js — simple FSM + health pings
let state = 'BOOT';
let winRef;

function broadcast(channel, data){ try { winRef?.webContents.send(channel, data); } catch(_){} }

module.exports = {
  init({ win }) {
    winRef = win;
    state = 'READYING';
    setInterval(() => {
      broadcast('health', { ts: Date.now(), state });
    }, 1000);
  },
  setState(s){ state = s; broadcast('lifecycle', s); },
  getState(){ return state; },
};
