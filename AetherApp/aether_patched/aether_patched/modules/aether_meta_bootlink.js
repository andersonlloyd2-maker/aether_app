// aether_meta_bootlink.js
import { recordThought } from './introspection_loop.js';
import { generateMetaFeedback } from './meta_feedback.js';

export function initMetaLoop(log) {
  log("[Meta] Initializing introspection loop...");

  return function metaHook(input) {
    recordThought(input);
    if (Math.random() > 0.8) {
      generateMetaFeedback(log);
    }
  };
}