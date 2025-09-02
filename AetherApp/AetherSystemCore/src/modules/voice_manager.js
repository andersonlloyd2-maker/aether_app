class VoiceManager {
  speak(text, emotion = 'Neutral') {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    if (emotion === 'Happy') utterance.pitch = 1.2;
    if (emotion === 'Sad') utterance.pitch = 0.8;
    speechSynthesis.speak(utterance);
  }
}

module.exports = VoiceManager;
