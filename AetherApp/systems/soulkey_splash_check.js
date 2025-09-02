const fs = require('fs');
const crypto = require('crypto');

function checkSoulkey(input) {
  const stored = fs.readFileSync('soulkey.hash', 'utf8');
  const hash = crypto.createHash('sha256').update(input).digest('hex');
  return stored === hash;
}