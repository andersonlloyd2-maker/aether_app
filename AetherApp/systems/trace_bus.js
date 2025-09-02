// systems/trace_bus.js — stores events + token timeline
let win; const events=[]; let id=1;
function push(type, data){
  const e = { id: id++, ts: new Date().toISOString(), type, data };
  events.push(e); if (events.length > 2000) events.shift();
  try { win?.webContents.send('log', `${e.ts} ${type}`); } catch {}
}
module.exports = {
  init({ win: w }){ win = w; },
  event(type, data){ push(type, data); },
  token(source, tok){ push('token.'+source, { t: tok }); },
  list(){ return events.slice(); }
};
