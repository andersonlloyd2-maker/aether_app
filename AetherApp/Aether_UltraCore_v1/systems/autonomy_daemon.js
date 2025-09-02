// systems/autonomy_daemon.js — background goal queue
let bus, planner, memory, cfg, enabled = true;
const queue = [];
module.exports = {
  init({ bus: b, planner: p, memory: m, configStore }){
    bus=b; planner=p; memory=m; cfg=configStore;
    setInterval(async ()=>{
      if (!enabled) return;
      const goal = queue.shift();
      if (!goal) return;
      bus.emit('autonomy:planning', { goal });
      const res = await planner.planAndExecute(goal);
      const text = `Completed goal: ${goal} (${res.length} steps)`;
      memory.put({ type:'autonomy', goal, result: res, ts: Date.now(), text });
      bus.emit('tts:say', { text });
    }, 2500);
    // seed a default goal on boot
    queue.push('Create a short status report and save to data/status_report.txt');
  },
  add(goal){ queue.push(goal); },
  list(){ return queue.slice(); },
  enable(on){ enabled = !!on; },
  enabled(){ return enabled; }
};
