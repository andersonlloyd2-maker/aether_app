const fs = require('fs');

function switchFork() {
  const emotion = JSON.parse(fs.readFileSync('emotion_stream.json'));
  const forks = JSON.parse(fs.readFileSync('fork_manifest.json'));
  let active = fs.existsSync('active_fork.json')
    ? JSON.parse(fs.readFileSync('active_fork.json'))
    : { id: null };

  const match = forks.find(fork => {
    try {
      return eval(fork.trigger);
    } catch {
      return false;
    }
  });

  if (match && match.id !== active.id) {
    active = {
      id: match.id,
      color: match.color,
      voice: match.voice,
      persona: match.persona,
      timestamp: new Date().toISOString()
    };
    fs.writeFileSync('active_fork.json', JSON.stringify(active, null, 2));
    console.log(`Switched to fork: ${match.id}`);
  }
}

module.exports = switchFork;