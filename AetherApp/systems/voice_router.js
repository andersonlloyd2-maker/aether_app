const fs = require('fs');

function routeVoice(emotion, archetype) {
  const voices = JSON.parse(fs.readFileSync('voices.json'));
  const key = `${archetype}-${emotion}`;
  return voices[key] || voices["default"];
}

module.exports = routeVoice;