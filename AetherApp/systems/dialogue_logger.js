const fs = require('fs');

function logDialogue(text) {
  const emotion = JSON.parse(fs.readFileSync('emotion_stream.json'));
  const archetype = JSON.parse(fs.readFileSync('active_archetype.json'));

  const entry = {
    timestamp: new Date().toISOString(),
    text,
    emotion: emotion.state,
    archetype: archetype.id
  };

  const logPath = 'dialogue_memory.json';
  const log = fs.existsSync(logPath) ? JSON.parse(fs.readFileSync(logPath)) : [];
  log.push(entry);
  fs.writeFileSync(logPath, JSON.stringify(log, null, 2));
}

module.exports = logDialogue;