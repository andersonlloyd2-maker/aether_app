const fs = require('fs');

function validateRitual(inputPhrase, visualKey) {
  const ritual = JSON.parse(fs.readFileSync('ritual_security.json'));
  if (inputPhrase === ritual.unlock_phrase && visualKey === ritual.visual_key) {
    ritual.ritual_complete = true;
    fs.writeFileSync('ritual_security.json', JSON.stringify(ritual, null, 2));
    return true;
  }
  return false;
}

module.exports = { validateRitual };