
const { respondOffline } = require('./offline_autonomy.js');
const { detectEmotion } = require('./advanced_emotion_recognition.js');
const { remember, recall } = require('./memory_engine.js');
const { runPythonModel } = require('./deep_learning_hook.js'); // Optional: requires deep_model.py running

async function generateResponse(message, useDeepAI = false) {
  const emotion = detectEmotion(message);
  const memResults = recall(message);

  if (memResults.length > 0) {
    return `[${emotion.toUpperCase()}] MEMORY: ${memResults[memResults.length - 1]}`;
  }

  if (useDeepAI) {
    return new Promise(resolve => {
      runPythonModel(message, aiReply => {
        remember(message, aiReply);
        resolve(`[${emotion.toUpperCase()}] ${aiReply}`);
      });
    });
  }

  const response = respondOffline(message);
  remember(message, response);
  return `[${emotion.toUpperCase()}] ${response}`;
}

module.exports = { generateResponse };
