// systems/emotion_pulse.js — Emotion Loop Driver

const { injectThought } = require('./thought_response_bridge');

function startEmotionPulse(interval = 12000) {
  console.log('[EmotionPulse] Starting emotion loop...');

  const pulse = async () => {
    while (true) {
      try {
        const emotion = global?.Aether?.emotion?.get?.() || 'neutral';
        console.log(`[💓 EmotionPulse] Current mood: ${emotion}`);

        if (global.Aether?.overlay) {
          global.Aether.overlay('emotion-pulse', emotion);
        }

        // Optional: escalate cognition if extreme
        if (['angry', 'curious', 'anxious'].includes(emotion)) {
          const inject = `Why do I feel ${emotion}?`;
          injectThought(inject);
        }

      } catch (err) {
        console.warn('[EmotionPulse] Error in loop:', err.message);
      }

      await new Promise(r => setTimeout(r, interval));
    }
  };

  pulse();
}

module.exports = { startEmotionPulse };