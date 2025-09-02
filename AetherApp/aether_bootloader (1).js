
const { logVoiceMemory } = require('./voice_memory');
const { generateASREThought } = require('./asre_core');
const { loadPlugins } = require('./plugin_loader');
const { syncAvatarToEmotion } = require('./avatar_sync');

function bootAetherSoul() {
  console.log('[Boot] Soul initializing...');
  loadPlugins();

  global.Aether = {
    voiceLog: logVoiceMemory,
    asre: generateASREThought,
    avatarSync: syncAvatarToEmotion
  };

  console.log('[Boot] Aether subsystems initialized.');
}
module.exports = { bootAetherSoul };
