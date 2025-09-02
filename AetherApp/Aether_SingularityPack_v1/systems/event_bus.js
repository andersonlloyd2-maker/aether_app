// systems/event_bus.js
const subs = new Map(); let win=null;
module.exports = {
  init({ win: w }){ win = w; },
  on(topic, fn){ (subs.get(topic) || subs.set(topic, []).get(topic)).push(fn); },
  emit(topic, payload){
    const list = subs.get(topic) || [];
    for(const fn of list){ try{ fn(payload);}catch(e){ console.warn('[bus]', e.message);} }
    try{ win?.webContents.send('log', `[${topic}] ${typeof payload==='string'?payload:JSON.stringify(payload)}`);}catch{}
  }
};
