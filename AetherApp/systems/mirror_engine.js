const fs = require('fs');

function reflectUserInput(input) {
  const emotion = JSON.parse(fs.readFileSync('emotion_stream.json'));
  const patterns = JSON.parse(fs.readFileSync('guidance_patterns.json'));

  const match = patterns.find(p => p.emotion === emotion.state);
  return match ? match.prompt.replace('{input}', input) : "I hear you.";
}

module.exports = reflectUserInput;