const { exec } = require('child_process');
const voiceLine = "I am the flame that shapes the void.";
exec(`powershell -Command "Add-Type –AssemblyName System.Speech;` +
     `$speak = New-Object System.Speech.Synthesis.SpeechSynthesizer;` +
     `$speak.Speak('${voiceLine}')"`, (err) => {
  if (err) console.error("Voice error:", err);
  else console.log("🔊 Flamebound Echo activated.");
});