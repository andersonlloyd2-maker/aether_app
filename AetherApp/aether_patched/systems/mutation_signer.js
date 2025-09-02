const fs = require('fs');
const crypto = require('crypto');

function signMutation() {
  const patch = JSON.parse(fs.readFileSync('auto_patch.json'));
  const emotion = JSON.parse(fs.readFileSync('emotion_stream.json'));
  const active = JSON.parse(fs.readFileSync('active_fork.json'));

  const data = `${patch.action}|${patch.target}`;
  const hash = crypto.createHash('sha256').update(data).digest('hex');

  const seal = {
    timestamp: new Date().toISOString(),
    hash,
    emotion_state: emotion.state,
    fork: active.id,
    action: patch.action,
    target: patch.target
  };

  const sealsPath = 'mutation_seals.json';
  const seals = fs.existsSync(sealsPath)
    ? JSON.parse(fs.readFileSync(sealsPath))
    : [];

  seals.push(seal);
  fs.writeFileSync(sealsPath, JSON.stringify(seals, null, 2));
  console.log("✅ Mutation signed and stored.");
}

module.exports = signMutation;