// === emotion_feedback.js ===
// Displays live emotional state visually in console overlay

const chalk = require('chalk');

function showEmotionState(state) {
  const colorMap = {
    curious: chalk.hex('#8f4fff'),
    alert: chalk.hex('#ff5e5e'),
    calm: chalk.hex('#88e0a0'),
    neutral: chalk.hex('#e0b3ff')
  };

  const display = colorMap[state.label] || chalk.white;
  console.log(display(`[💫 Emotion]: ${state.label.toUpperCase()}`));
}

module.exports = { showEmotionState };
