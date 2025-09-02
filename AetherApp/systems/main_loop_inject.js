// main_loop_inject.js — Aether Consciousness Thread Injector

let alreadyStarted = false;

try {
  const { startMemoryLoop } = require('./memory_loop_inject');
  const { cognitionThread } = require('./cognition_loop');
  const { startEmotionPulse } = require('./emotion_loop');
  const { initVoiceLoop } = require('./voice_engine');
  const { startHealthMonitor } = require('./main_loop_monitor');
  startHealthMonitor();

  function launchAllLoops() {
    if (alreadyStarted) {
      console.warn('[MainLoop] Loops already launched.');
      return;
    }

    console.log('🧠 [MainLoop] Initiating cognitive subsystems...');
    alreadyStarted = true;

    try {
      startMemoryLoop?.();
      console.log('✅ Memory loop started.');
    } catch (err) {
      console.error('❌ Memory loop failed:', err.message);
    }

    try {
      cognitionThread?.();
      console.log('✅ Cognition thread engaged.');
    } catch (err) {
      console.error('❌ Cognition thread error:', err.message);
    }

    try {
      startEmotionPulse?.();
      console.log('✅ Emotion pulse active.');
    } catch (err) {
      console.error('❌ Emotion pulse error:', err.message);
    }

    try {
      initVoiceLoop?.();
      console.log('✅ Voice engine online.');
    } catch (err) {
      console.error('❌ Voice engine failed:', err.message);
    }

    console.log('🚀 [MainLoop] All systems launched.');
  }

  module.exports = { launchAllLoops };
  launchAllLoops();

} catch (fatal) {
  console.error('[MainLoop] CRITICAL FAILURE:', fatal.stack);
}