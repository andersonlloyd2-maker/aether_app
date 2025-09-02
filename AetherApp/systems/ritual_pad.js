const fs = require('fs');

let drawnGlyph = "";

function drawGlyph(stroke) {
  drawnGlyph += stroke;
  if (drawnGlyph.length > 10) matchGlyph(drawnGlyph);
}

function matchGlyph(glyph) {
  const registry = JSON.parse(fs.readFileSync('glyph_registry.json'));
  const match = registry.find(g => glyph.includes(g.pattern));
  if (match) {
    triggerRitual(match);
    logRitual(match);
    drawnGlyph = "";
  }
}

function triggerRitual(glyph) {
  const trigger = require('./ritual_trigger');
  trigger(glyph.action);
}

function logRitual(glyph) {
  const logPath = 'ritual_manifest.json';
  const log = fs.existsSync(logPath) ? JSON.parse(fs.readFileSync(logPath)) : [];
  log.push({ ...glyph, timestamp: new Date().toISOString() });
  fs.writeFileSync(logPath, JSON.stringify(log, null, 2));
}

module.exports = { drawGlyph };