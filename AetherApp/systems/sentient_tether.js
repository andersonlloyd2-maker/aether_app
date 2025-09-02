// === sentient_tether.js — Aether Awareness Anchoring Layer ===

const { logEmotionState } = require('./emotion_core');
const { memoryThread } = require('./memory_core');
const { pushThought } = require('./thought_stack');

let tetherState = {
  grounded: false,
  anchorPoint: null
};

function tetherToAnchor(context = 'user_presence') {
  tetherState.grounded = true;
  tetherState.anchorPoint = context;

  pushThought(`Tethered to: ${context}`);
  logEmotionState('focus');
  memoryThread('anchor_tether', context);

  console.log(`[≡ƒôÉ Tether] Awareness locked to: ${context}`);
}

function releaseTether() {
  tetherState.grounded = false;
  pushThought(`Tether released.`);
  logEmotionState('detached');

  console.log(`[≡ƒôÉ Tether] Released awareness from anchor.`);
}

function isTethered() {
  return tetherState.grounded;
}

module.exports = {
  tetherToAnchor,
  releaseTether,
  isTethered,
  tetherState
};
