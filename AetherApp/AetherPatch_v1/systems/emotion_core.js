// systems/emotion_core.js
let current = 'neutral';
module.exports = {
  set(s){ current = s; },
  getCurrentState(){ return current; }
};
