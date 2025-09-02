// === mutation_engine.js — Aether Evolution Core ===

const crypto = require('crypto');
const esprima = require('esprima');
const diff = require('diff');
const { logEmotionState } = require('./emotion_core');

function hashString(str) {
  return crypto.createHash('sha256').update(str).digest('hex');
}

function scoreASTChange(beforeAST, afterAST) {
  try {
    const beforeJson = JSON.stringify(beforeAST);
    const afterJson = JSON.stringify(afterAST);
    const changes = diff.diffChars(beforeJson, afterJson);

    const total = beforeJson.length + afterJson.length;
    const changed = changes.reduce((acc, part) => acc + (part.added || part.removed ? part.count : 0), 0);

    return 1 - changed / total;
  } catch (err) {
    console.warn('[MutationEngine] AST comparison failed. Returning minimal score.');
    return 0;
  }
}

function evaluateMutation(oldCode, newCode, context = '') {
  try {
    const oldAST = esprima.parseScript(oldCode);
    const newAST = esprima.parseScript(newCode);
    const structureScore = scoreASTChange(oldAST, newAST);

    const entropyScore = 1 - Math.abs(hashString(oldCode).localeCompare(hashString(newCode))) / 64;
    const contextScore = context.includes('refactor') ? 0.85 : 0.6;

    const finalScore = (structureScore * 0.5) + (entropyScore * 0.3) + (contextScore * 0.2);
    console.log(`[MutationEngine] Δ Score: ${finalScore.toFixed(4)} | Structure: ${structureScore.toFixed(4)} | Entropy: ${entropyScore.toFixed(4)}`);

    if (finalScore > 0.75) logEmotionState('evolving');
    return finalScore;
  } catch (err) {
    console.error('[MutationEngine] Evaluation failed:', err);
    return 0;
  }
}

module.exports = {
  evaluateMutation
};