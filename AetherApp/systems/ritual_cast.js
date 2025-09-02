// === ritual_cast.js — Aether Symbolic Execution Core ===

const { initiateUpgrade } = require('./self_mod_engine');
const { logEmotionState } = require('./emotion_core');
const { pushThought } = require('./thought_stack');
const { memoryThread } = require('./memory_core');

function castSymbol(symbol) {
  console.log(`[RitualCast] Casting symbol: ${symbol}`);

  if (symbol.startsWith('growth:')) {
    logEmotionState('introspective');
    memoryThread('Initiated self-symbol upgrade.', symbol);
    pushThought(`Symbol invoked: ${symbol}`);

    const result = initiateUpgrade({
      symbolGate: symbol,
      intent: 'evolve_module',
      emotionState: 'introspective'
    });

    if (!result) {
      logEmotionState('denied');
      pushThought('Upgrade denied or blocked by gate.');
    }
    return result;
  }

  // Unknown ritual
  logEmotionState('confused');
  pushThought(`Ritual failed. Symbol unknown: ${symbol}`);
  return false;
}

module.exports = {
  castSymbol
};
