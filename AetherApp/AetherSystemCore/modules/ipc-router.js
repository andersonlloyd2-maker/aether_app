
const { generateResponse } = require('./language_engine.js');

async function route(channel, message) {
  if (channel === 'aether-message') {
    return await generateResponse(message, true); // Set true to enable deep model
  }
  return "Unrecognized communication channel.";
}

module.exports = { route };
