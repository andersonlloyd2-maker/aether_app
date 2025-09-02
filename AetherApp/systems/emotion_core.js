// systems/emotion_core.js — simple state + trace hook
let state = 'calm', trace;
module.exports = {
  init({ trace: t }){ trace = t; },
  set(s){ state = s || 'calm'; trace?.event('emotion.set', { state }); },
  get(){ return state; }
};
