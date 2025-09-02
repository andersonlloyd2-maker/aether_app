// adaptive_core.js
let learningBank = [];

export function observePattern(input, emotion) {
  learningBank.push({ input, emotion });
  if (learningBank.length > 50) learningBank.shift();
}

export function summarizePatterns() {
  const summary = {};
  for (const entry of learningBank) {
    summary[entry.emotion] = (summary[entry.emotion] || 0) + 1;
  }
  return summary;
}