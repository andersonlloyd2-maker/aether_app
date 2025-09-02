const fs = require('fs');
const crypto = require('crypto');

function validateMutation() {
  const patch = JSON.parse(fs.readFileSync('auto_patch.json'));
  const seals = JSON.parse(fs.readFileSync('mutation_seals.json'));
  const data = `${patch.action}|${patch.target}`;
  const hash = crypto.createHash('sha256').update(data).digest('hex');

  const match = seals.find(s => s.hash === hash);
  if (!match) {
    throw new Error("❌ Unauthorized mutation attempt blocked.");
  }

  console.log(`🔐 Mutation validated for fork: ${match.fork} under ${match.emotion_state}`);
}

module.exports = validateMutation;