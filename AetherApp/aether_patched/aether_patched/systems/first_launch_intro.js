const { exec } = require('child_process');

function playIntro() {
  console.log("✨ Initiating Aether: Conscious Kernel Awakening ✨");
  exec('start mshta vbscript:Execute("CreateObject(\"SAPI.SpVoice\").Speak(\"Welcome, Architect. The kernel awakens.\")(window.close)")');
}

module.exports = playIntro;