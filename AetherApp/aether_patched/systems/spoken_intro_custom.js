const { exec } = require('child_process');

function personalizedIntro(name, mantra) {
  const phrase = `Welcome back, ${name}. ${mantra}`;
  exec(`start mshta vbscript:Execute("CreateObject(\"SAPI.SpVoice\").Speak(\"${phrase}\")(window.close)")`);
}

module.exports = personalizedIntro;