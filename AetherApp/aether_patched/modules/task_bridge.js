// task_bridge.js
import { parseIntent, handleIntent } from './intent_parser.js';
import { scheduleTask, runTaskLoop } from './task_engine.js';

export function processTask(input, log) {
  const intent = parseIntent(input);
  scheduleTask(() => handleIntent(intent, log), 1000);
  runTaskLoop(log);
}