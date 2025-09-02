const fs = require('fs');

function castRitual(ritualId) {
  const manifest = JSON.parse(fs.readFileSync('ritual_manifest.json'));
  const ritual = manifest.find(r => r.id === ritualId);
  if (!ritual) {
    console.log(`❌ Ritual '${ritualId}' not found.`);
    return;
  }

  console.log(`🔮 Casting Ritual: ${ritual.id}`);
  console.log(`📜 Phrase: ${ritual.spoken_phrase}`);
  console.log(`🧠 Effect: ${ritual.effect}`);
  console.log(`🖼 Glyph: ${ritual.visual}`);
}

module.exports = castRitual;