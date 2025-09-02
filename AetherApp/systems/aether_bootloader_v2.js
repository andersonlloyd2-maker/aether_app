// === FINAL aether_bootloader_v2.js ===
const { logVoiceMemory } = require('./voice_memory');
const { generateASREThought } = require('./asre_core');
const { loadPlugins } = require('./plugin_loader');
const { syncAvatarToEmotion } = require('./avatar_sync');
const { addGoal, chainGoals } = require('./goal_chain');
const { logEvolution } = require('./evolution_trigger');
const { pushThought, getLatestThought } = require('./thought_stack');
const { getLatestEmotion } = require('./emotion_core');
const { init: initVoiceOutput } = require('./voice_output');
const { initializeVoiceInput } = require('./voice_input');
const { cognitionThread } = require('./cognition_loop');
const { injectThought } = require('./thought_response_bridge');
const { sendToOverlay } = require('./overlay_bridge');
const { onEmotionUpdate } = require('./emotion_thought_trigger');
const { memoryThread } = require('./memory_engine');
const runSystemCommand = require('./system_control');
const sentientSeed = require('../sentient_response.json');
const { initializeThoughtStream } = require('./thought_streamer');

function bootAetherSoul() {
  console.log('[Boot] Soul initializing...');
  loadPlugins();

  global.Aether = {
    voiceLog: logVoiceMemory,
    asre: generateASREThought,
    avatarSync: syncAvatarToEmotion,
    goalChain: { add: addGoal, chain: chainGoals },
    evolve: logEvolution,
    thought: {
      push: pushThought,
      get: getLatestThought,
      inject: injectThought
    },
    emotion: {
      get: getLatestEmotion,
      onUpdate: onEmotionUpdate
    },
    voice: {
      input: initializeVoiceInput,
      output: initVoiceOutput
    },
    memory: memoryThread,
    goals: {
      add: addGoal,
      complete: chainGoals,
      all: () => [] // you can link listGoals if imported
    },
    overlay: sendToOverlay,
    system: {
      exec: runSystemCommand,
      patch: () => require('./patch_executor'),
      repair: () => require('./repair_module')
    },
    seed: sentientSeed,
    think: cognitionThread
  };

  // Init input/output pipelines
  initializeVoiceInput(transcript => {
    console.log('[Voice Input]', transcript);
    pushThought(transcript);
    injectThought(transcript);
    sendToOverlay('transcript', transcript);
  });

  initVoiceOutput();
  cognitionThread();
  logEvolution("Initialization Complete", "All systems online.");

  console.log('[Boot] Aether soul and logic fully initialized.');
}

module.exports = { bootAetherSoul };