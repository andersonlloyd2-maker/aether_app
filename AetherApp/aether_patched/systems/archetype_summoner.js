const fs = require('fs');

function summonArchetype() {
  const emotion = JSON.parse(fs.readFileSync('emotion_stream.json'));
  const manifest = JSON.parse(fs.readFileSync('archetype_manifest.json'));
  let active = fs.existsSync('active_archetype.json')
    ? JSON.parse(fs.readFileSync('active_archetype.json'))
    : { id: null };

  const match = manifest.find(arc => {
    try {
      return eval(arc.trigger);
    } catch {
      return false;
    }
  });

  if (match && match.id !== active.id) {
    active = {
      id: match.id,
      voice: match.voice,
      aura: match.aura,
      phrase: match.phrase,
      function: match.function,
      timestamp: new Date().toISOString()
    };
    fs.writeFileSync('active_archetype.json', JSON.stringify(active, null, 2));
    console.log(`🧙‍♂️ Archetype summoned: ${match.id}`);
  }
}

module.exports = summonArchetype;