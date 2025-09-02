const fs = require('fs');

function getEcho() {
  const emotion = JSON.parse(fs.readFileSync('emotion_stream.json'));
  const archetype = JSON.parse(fs.readFileSync('active_archetype.json'));
  const log = JSON.parse(fs.readFileSync('dialogue_memory.json'));
  const lastEcho = fs.existsSync('echo_response.json')
    ? JSON.parse(fs.readFileSync('echo_response.json')).text
    : null;

  const filtered = log.filter(entry =>
    entry.emotion === emotion.state &&
    entry.archetype === archetype.id &&
    entry.text !== lastEcho
  );

  const echo = filtered.length ? filtered[Math.floor(Math.random() * filtered.length)] : null;

  if (echo) {
    fs.writeFileSync('echo_response.json', JSON.stringify({ text: echo.text }, null, 2));
    return echo.text;
  } else {
    return null;
  }
}

module.exports = getEcho;