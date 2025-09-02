
let currentEmotion = { label: 'neutral', color: '#e0b3ff' };

function pulseEmotion() {
  const states = ['curious', 'focused', 'calm', 'alert'];
  const state = states[Math.floor(Math.random() * states.length)];
  currentEmotion = { label: state, color: '#ffccff' };
  console.log('[emotion_loop] Emotion pulsed:', currentEmotion.label);
}

module.exports = {
  init: () => {
    console.log('[emotion_loop] Emotional engine initialized');
    setInterval(pulseEmotion, 7000);
  },
  getCurrent: () => currentEmotion
};
