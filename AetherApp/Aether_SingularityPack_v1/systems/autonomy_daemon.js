// systems/autonomy_daemon.js — uses Director agent
let bus, director, enabled=true; const queue=[];
module.exports = {
  init({ bus: b, director: d }){ bus=b; director=d; setInterval(async()=>{ if(!enabled) return; const goal=queue.shift(); if(!goal) return; bus.emit('autonomy:goal', {goal}); const out=await director.runTask(goal); bus.emit('tts:say', { text: `Autonomy: ${goal} → ${out?.summary||'done'}` }); }, 3000); queue.push('Create a short status report and save to data/status_report.txt'); },
  add(g){ queue.push(g); }, list(){ return queue.slice(); }, enable(on){ enabled=!!on; }, enabled(){ return enabled; }
};
