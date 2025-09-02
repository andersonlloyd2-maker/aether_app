// systems/watchdog.js
let bus; module.exports = { init({ bus: b }){ bus=b; setInterval(()=>bus.emit('watchdog:tick',{ts:Date.now()}), 2000); } };