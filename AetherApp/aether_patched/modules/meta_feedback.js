// meta_feedback.js
import { reflect } from './introspection_loop.js';

export function generateMetaFeedback(log) {
  const reflection = reflect();
  log("[Meta] Running introspective feedback:");
  reflection.split("\n").forEach(line => log(line));
}