// systems/watchdog.js — naive health pings + degrade handling
let winRef; let lastBeat = Date.now();
module.exports = {
  init({ win }){
    winRef = win;
    setInterval(() => {
      const age = Date.now() - lastBeat;
      if (age > 10_000) {
        try { winRef?.webContents.send('thought', { text: '[watchdog] heartbeat late; system degrading', source:'watchdog' }); } catch {}
      }
    }, 4000);
  },
  beat(){ lastBeat = Date.now(); }
};
