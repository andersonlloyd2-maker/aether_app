const fs = require('fs');
const reflect = require('./reflection_engine');

function logDialogue(speaker, text) {
  const entry = {
    timestamp: new Date().toISOString(),
    speaker,
    text,
    emotion: detectEmotion(text),
    archetype: detectArchetype(text)
  };
  entry.echo = reflect(entry);

  const path = 'dialogue_stream.json';
  const log = fs.existsSync(path) ? JSON.parse(fs.readFileSync(path)) : [];
  log.push(entry);
  fs.writeFileSync(path, JSON.stringify(log, null, 2));
}

function detectEmotion(text) {
  const patterns = JSON.parse(fs.readFileSync('echo_patterns.json'));
  const match = patterns.emotions.find(e => text.toLowerCase().includes(e.keyword));
  return match ? match.label : "Neutral";
}

function detectArchetype(text) {
  const patterns = JSON.parse(fs.readFileSync('echo_patterns.json'));
  const match = patterns.archetypes.find(a => text.toLowerCase().includes(a.keyword));
  return match ? match.label : "Unknown";
}

module.exports = logDialogue;