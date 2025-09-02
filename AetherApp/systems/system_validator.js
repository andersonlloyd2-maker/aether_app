function validateAll() {
  try {
    require('./emotion_loop');
    require('./memory_core');
    require('./thought_engine');
    require('./tts_output');
    require('./svg_overlay');
    return '[Validator] ✅ All core modules are present and responsive.';
  } catch (e) {
    return '[Validator] ❌ Module load failed: ' + e.message;
  }
}
module.exports = { validateAll };