// systems/scheduler.js — simple recurring goals without external deps
module.exports = {
  init(){
    // every ~60s schedule a small housekeeping goal
    setInterval(() => {
      global.aetherGoalQueue = global.aetherGoalQueue || [];
      global.aetherGoalQueue.push('Append a timestamped heartbeat line to data/heartbeat.log');
    }, 60 * 1000);
  }
};
