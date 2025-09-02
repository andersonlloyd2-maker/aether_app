// === perception_engine.js ===
// Simulates basic sensory parsing (textual input)
function interpretStimulus(input) {
  const lower = input.toLowerCase();
  if (lower.includes("danger")) return "threat";
  if (lower.includes("hello")) return "greeting";
  if (lower.includes("sad")) return "empathy";
  return "neutral";
}
module.exports = { interpretStimulus };
