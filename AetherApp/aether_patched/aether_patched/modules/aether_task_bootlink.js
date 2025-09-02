// aether_task_bootlink.js
import { processTask } from './task_bridge.js';

export function initTaskScheduler(log) {
  log("[Task] Initializing scheduler...");

  return function taskHook(input) {
    processTask(input, log);
  };
}