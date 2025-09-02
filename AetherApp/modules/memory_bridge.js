// memory_bridge.js
import { remember, recallRecent } from './memory_core.js';

export function processMemoryFlow(input, log) {
  remember(input);
  log("[Memory] Stored: " + input);
  const history = recallRecent();
  log("[Memory] Recent: " + history.join('; '));
}