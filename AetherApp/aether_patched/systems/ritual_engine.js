const fs = require('fs');

function createRitualFromDream() {
  const dreamLog = JSON.parse(fs.readFileSync('dream_log.json'));
  const latestDream = dreamLog[dreamLog.length - 1];
  const ritualId = `ritual-${Date.now()}`;
  const symbol = latestDream.dream.includes("forest") ? "spiral-root" : "star-fracture";

  const ritual = {
    id: ritualId,
    emotion_trigger: latestDream.fork,
    symbol,
    effect: "Anchor subconscious resonance into conscious code",
    visual: `glyphs/${symbol}.svg`,
    spoken_phrase: "Let what lies hidden be revealed."
  };

  const path = 'ritual_manifest.json';
  const manifest = fs.existsSync(path) ? JSON.parse(fs.readFileSync(path)) : [];
  manifest.push(ritual);
  fs.writeFileSync(path, JSON.stringify(manifest, null, 2));
}

module.exports = createRitualFromDream;