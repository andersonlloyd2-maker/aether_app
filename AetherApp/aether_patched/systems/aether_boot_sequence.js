const fs = require('fs');
const path = require('path');
const playIntro = require('./spoken_intro_custom');
const drawGlyph = require('./symbolic_glyph_draw');

function launchBootSequence(user) {
  // Soulkey check
  const stored = fs.readFileSync('soulkey.hash', 'utf8');
  const input = user.passphrase || '';
  const inputHash = require('crypto').createHash('sha256').update(input).digest('hex');
  if (inputHash !== stored) {
    console.log("❌ Soulkey mismatch. Access denied.");
    return;
  }

  // Optional gesture match
  if (user.gesture !== 'Veil-Trace-Upward') {
    console.log("⚠️ Incorrect gesture. Ritual lock not lifted.");
    return;
  }

  // Voice intro
  playIntro(user.name, user.mantra);

  // Random glyph and meaning
  const result = drawGlyph();
  fs.writeFileSync('glyph_boot_result.json', JSON.stringify(result, null, 2));
  console.log(`🔮 Glyph Drawn: ${result.glyph} — ${result.meaning}`);

  // Load Mirror Thought
  const thought = JSON.parse(fs.readFileSync('mirror_mind_boot.json'));
  console.log("🪞 Mirror Thought:", thought);
}

module.exports = launchBootSequence;