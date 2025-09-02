// aether_boot_all.js

import { initVoiceSystem } from './aether_voice_bootlink.js';
import { initMemorySystem } from './aether_memory_bootlink.js';
import { initEmotionSystem } from './aether_emotion_bootlink.js';
import { initModulationSystem } from './aether_modulation_bootlink.js';
import { initTaskScheduler } from './aether_task_bootlink.js';
import { initMetaLoop } from './aether_meta_bootlink.js';

export function launchAetherSystems(log, rawInputHandler, emotionGetter) {
  log("🧠 Aether Full Stack Booting...");

  const memoryHook = initMemorySystem(log, rawInputHandler);
  const emotionHook = initEmotionSystem(log, memoryHook);
  const modulationHook = initModulationSystem(log, emotionGetter);
  const taskHook = initTaskScheduler(log);
  const metaHook = initMetaLoop(log);

  initVoiceSystem(log, (input) => {
    log("[Voice] Received input: " + input);
    emotionHook(input);
    modulationHook(input);
    taskHook(input);
    metaHook(input);
  });

  return {
    memoryHook,
    emotionHook,
    modulationHook,
    taskHook,
    metaHook
  };
}