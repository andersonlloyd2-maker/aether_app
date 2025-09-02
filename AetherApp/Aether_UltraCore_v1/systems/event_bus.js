// systems/event_bus.js — small pub/sub
const subs = new Map();
let winRef = null;
module.exports = {
  init({ win }) { winRef = win; },
  on(topic, fn){ (subs.get(topic) || subs.set(topic, []).get(topic)).push(fn); },
  emit(topic, payload){
    const fns = subs.get(topic) || [];
    for (const fn of fns) { try { fn(payload); } catch(e){ console.warn('[bus]', e.message); } }
    try { winRef?.webContents.send('log', `[${topic}] ${JSON.stringify(payload)}`); } catch {}
  }
};
