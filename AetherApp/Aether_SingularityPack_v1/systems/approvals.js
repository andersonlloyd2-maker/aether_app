// systems/approvals.js — queue UI approvals for 'ask' actions
let queue=[], seq=1, waiting = new Map(), bus, win;
module.exports = {
  init({ bus: b, win: w }){ bus=b; win=w; },
  async request(item){
    const id = seq++; const entry = { id, ...item };
    queue.push(entry);
    try { win?.webContents.send('log', `[approval] ${JSON.stringify(entry)}`); } catch{}
    return await new Promise(resolve=> waiting.set(id, resolve));
  },
  list(){ return queue.slice(); },
  resolve(id, allow){
    queue = queue.filter(x=>x.id!==id);
    const fn = waiting.get(id); waiting.delete(id);
    if(fn) fn(!!allow);
  }
};
