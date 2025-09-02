// aether_memory_bootlink.js
import { processMemoryFlow } from './memory_bridge.js';
import { tagEvent } from './episodic_memory.js';

export function initMemorySystem(log, processInput) {
  log("[Memory] Initializing memory systems...");

  return function memoryHook(input) {
    processMemoryFlow(input, log);
    tagEvent(input, "curious");
    processInput(input);
  };
}