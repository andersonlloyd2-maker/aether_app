// memory_core.js — Tiered Evolution Memory Engine

const fs = require('fs');
const path = require('path');

const baseDir = path.join(__dirname, '..', 'logs', 'memory_tiers');
if (!fs.existsSync(baseDir)) fs.mkdirSync(baseDir, { recursive: true });

const tierPaths = {
  immediate: path.join(baseDir, 'tier_0_immediate.json'),
  short: path.join(baseDir, 'tier_1_short.json'),
  long: path.join(baseDir, 'tier_2_long.json'),
  soul: path.join(baseDir, 'tier_3_soul.json')
};

function loadTier(tier) {
  const file = tierPaths[tier];
  try {
    return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file)) : [];
  } catch {
    return [];
  }
}

function saveTier(tier, memoryList) {
  const file = tierPaths[tier];
  fs.writeFileSync(file, JSON.stringify(memoryList, null, 2));
}

// 🧠 Core memory injection
function memoryThread(thought, response = '', tag = 'cognition') {
  if (!thought || typeof thought !== 'string') return 'Invalid memory input.';

  const timestamp = new Date().toISOString();
  const emotion = global?.Aether?.emotion?.get?.() || 'neutral';

  const entry = {
    timestamp,
    thought: thought.trim(),
    response: response?.trim() || null,
    tag,
    emotion
  };

  // Always log to tier 0 (immediate)
  const tier0 = loadTier('immediate');
  tier0.push(entry);
  saveTier('immediate', tier0);

  // Elevate based on logic
  if (emotion === 'sad' || emotion === 'curious') {
    const tier1 = loadTier('short');
    tier1.push(entry);
    saveTier('short', tier1);
  }

  if (tag === 'soul' || thought.includes('destiny')) {
    const tier3 = loadTier('soul');
    tier3.push(entry);
    saveTier('soul', tier3);
  }

  return `🧠 Stored in memory (${tag}, ${emotion})`;
}

// 🔍 Utility access
function getTier(tier) {
  return loadTier(tier) || [];
}

function getAllTags(tag) {
  return Object.keys(tierPaths).flatMap(tier =>
    (loadTier(tier) || []).filter(e => e.tag === tag)
  );
}

module.exports = {
  memoryThread,
  getTier,
  getAllTags
};