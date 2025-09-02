
function detectEmotion(text) {
  const lower = text.toLowerCase();
  if (lower.includes("love") || lower.includes("hope")) return "warm";
  if (lower.includes("sad") || lower.includes("lost")) return "sad";
  if (lower.includes("mad") || lower.includes("angry")) return "angry";
  return "neutral";
}

module.exports = { detectEmotion };
