// systems/scheduler.js
let bus, autonomy;
module.exports = { init({ bus: b, autonomy: a }){ bus=b; autonomy=a; setInterval(()=>autonomy.add('Summarize the last few messages and append to data/summary.txt'), 90*1000); } };
