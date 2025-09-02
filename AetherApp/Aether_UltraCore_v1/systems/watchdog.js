// systems/watchdog.js — monitors heartbeats
let bus, last = Date.now();
module.exports = {
  init({ bus: b }){
    bus=b;
    setInterval(()=>{
      const lag = Date.now() - last;
      if (lag > 5000) bus.emit('watchdog:lag', { lag });
      last = Date.now();
    }, 2000);
  }
};
