const fs = require('fs');
const crypto = require('crypto');

const soulkeyPath = 'soulkey.hash';

function setSoulkey(phrase) {
  const hash = crypto.createHash('sha256').update(phrase).digest('hex');
  fs.writeFileSync(soulkeyPath, hash);
  console.log("Soulkey locked.");
}

function verifySoulkey(input) {
  const hash = crypto.createHash('sha256').update(input).digest('hex');
  const stored = fs.existsSync(soulkeyPath) ? fs.readFileSync(soulkeyPath, 'utf8') : '';
  return stored === hash;
}

module.exports = { setSoulkey, verifySoulkey };