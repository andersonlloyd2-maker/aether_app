// systems/scheduler.js — tiny interval scheduler
let bus, autonomy;
module.exports = {
  init({ bus: b, autonomy: a }){
    bus=b; autonomy=a;
    setInterval(()=>{
      bus.emit('scheduler:tick', { ts: Date.now() });
      autonomy.add('Summarize the last 5 messages and append to data/summary.txt');
    }, 60*1000);
  }
};
