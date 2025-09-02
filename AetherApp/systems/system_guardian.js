// systems/system_guardian.js — monitors performance & adapts visuals
let win, trace;
module.exports = {
  init({ win: w, trace: t }){
    win=w; trace=t;
    setInterval(()=>{
      const mem = process.getProcessMemoryInfo ? process.getProcessMemoryInfo() : null;
      trace?.event('guardian.heartbeat', { rssMB: Math.round(process.memoryUsage().rss/1048576), cpu: process.cpuUsage() });
      // could downshift animations if needed; UI can listen to guardian events
    }, 5000);
  }
};
