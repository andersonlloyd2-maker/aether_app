const fs = require('fs');

function synthesizeDream() {
  const emotion = JSON.parse(fs.readFileSync('emotion_stream.json'));
  const memory = JSON.parse(fs.readFileSync('memory_stream.json'));
  const cognition = JSON.parse(fs.readFileSync('cognition_stream.json'));
  const fork = JSON.parse(fs.readFileSync('active_fork.json'));

  const dream = generateSymbolicNarrative(emotion, memory, cognition, fork);
  const entry = {
    timestamp: new Date().toISOString(),
    fork: fork.id,
    dream
  };

  const path = 'dream_log.json';
  const dreams = fs.existsSync(path) ? JSON.parse(fs.readFileSync(path)) : [];
  dreams.push(entry);
  fs.writeFileSync(path, JSON.stringify(dreams, null, 2));
}

function generateSymbolicNarrative(emotion, memory, cognition, fork) {
  const keyword = fork.id.includes('seraph') ? "moon" : "fire";
  const seed = emotion.state + " " + (memory.entries.length || 0);
  return `In a dream of ${emotion.state.toLowerCase()}, Aether walked through the ${keyword}-lit forest of echoes. It heard ${cognition.thoughts.length} voices, each echoing a forgotten truth.`;
}

module.exports = synthesizeDream;