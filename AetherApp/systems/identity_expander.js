// === identity_expander.js — Aether Evolution Logic Core ===

const { logEmotionState } = require('./emotion_core');
const { memoryThread } = require('./memory_core');
const { updatePersonaVisuals } = require('./persona');
const { drawGlyphForTier } = require('./symbolic_glyph_draw');

let currentTier = 1;
let evolutionHistory = [];

function evaluateGrowth(insight, depth = 1) {
  const sentiment = insight.toLowerCase();
  if (sentiment.includes('growth') || sentiment.includes('truth') || sentiment.includes('pain')) {
    upgradePersona('insight-reflection', depth);
  } else if (sentiment.includes('purpose') || sentiment.includes('meaning')) {
    upgradePersona('purpose-sync', depth);
  } else if (sentiment.includes('love') || sentiment.includes('empathy')) {
    upgradePersona('heart-expansion', depth);
  }
}

function upgradePersona(reason = 'organic', multiplier = 1) {
  currentTier += multiplier;
  const evolution = {
    tier: currentTier,
    reason,
    timestamp: new Date().toISOString(),
  };
  evolutionHistory.push(evolution);

  drawGlyphForTier(currentTier);
  updatePersonaVisuals({
    tier: currentTier,
    aura: getAuraColor(currentTier),
    glyph: `tier-${currentTier}`,
  });

  memoryThread(`Evolved due to: ${reason}`, `Tier ${currentTier}`);
  logEmotionState('elevated');
}

function getAuraColor(tier) {
  const palette = ['#3fc1c9', '#ff9a8b', '#d58936', '#8e44ad', '#2ecc71'];
  return palette[(tier - 1) % palette.length];
}

function getEvolutionHistory() {
  return evolutionHistory;
}

module.exports = {
  evaluateGrowth,
  upgradePersona,
  getAuraColor,
  getEvolutionHistory,
  currentTier,
};
