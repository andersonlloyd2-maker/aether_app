// systems/approvals.js
let queue=[], seq=1, trace, cfg, win;
module.exports = {
  init({ trace: t, configStore, win: w }){ trace=t; cfg=configStore; win=w; },
  request(tool, prompt, args){ const id=seq++; const item={ id, tool, prompt, args }; queue.push(item); trace.event('approval.request',{ id, tool }); return new Promise(res=>item._res=res); },
  list(){ return queue.map(({_res, ...x})=>x); },
  resolve(id, allow){ const i=queue.findIndex(q=>q.id===id); if(i>=0){ const it=queue.splice(i,1)[0]; trace.event('approval.resolve',{ id, allow }); it._res?.(!!allow); } return { ok:true }; }
};
