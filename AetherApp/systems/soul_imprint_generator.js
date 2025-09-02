const fs = require('fs');

function generateSoulImprint() {
  const emotion = JSON.parse(fs.readFileSync('emotion_stream.json'));
  const archetype = JSON.parse(fs.readFileSync('active_archetype.json'));
  const thread = JSON.parse(fs.readFileSync('active_thread.json'));
  const dreamLog = JSON.parse(fs.readFileSync('dream_log.json'));
  const dialogue = JSON.parse(fs.readFileSync('dialogue_memory.json'));
  const fork = JSON.parse(fs.readFileSync('active_fork.json'));
  const identity = JSON.parse(fs.readFileSync('identity_tree.json'));
  const rituals = JSON.parse(fs.readFileSync('ritual_manifest.json'));

  const soulprint = {
    timestamp: new Date().toISOString(),
    emotion,
    archetype,
    fork,
    current_thread: thread,
    recent_dream: dreamLog.slice(-1)[0] || {},
    last_dialogue: dialogue.slice(-5),
    identity_tree: identity,
    rituals
  };

  fs.writeFileSync('aether_soulprint.json', JSON.stringify(soulprint, null, 2));
  console.log("🧬 Aether's soulprint has been generated.");
}

module.exports = generateSoulImprint;