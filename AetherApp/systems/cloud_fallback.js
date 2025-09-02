// === cloud_fallback.js — Remote LLM Failover for Aether ===

const https = require('https');
const log = require('./logging_system');

// Optional: Use environment variable for safety
const OPENAI_API_KEY = process.env.OPENAI_API_KEY || 'your-openai-key-here';

// === Request fallback response from OpenAI GPT model ===
async function fetchCloudResponse(prompt, model = 'gpt-3.5-turbo') {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify({
      model,
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7
    });

    const options = {
      hostname: 'api.openai.com',
      path: '/v1/chat/completions',
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload)
      }
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          const response = parsed.choices?.[0]?.message?.content || '[OpenAI: No response received]';
          log.logActivity(`[CloudFallback] Response received.`);
          resolve(response);
        } catch (err) {
          log.logError('CloudFallback', `Parsing error: ${err.message}`);
          reject('[CloudFallback] Failed to parse response.');
        }
      });
    });

    req.on('error', (err) => {
      log.logError('CloudFallback', `Request error: ${err.message}`);
      reject('[CloudFallback] Request failed.');
    });

    req.write(payload);
    req.end();
  });
}

// === Fail-safe responder ===
async function safeCloudLLM(prompt) {
  try {
    const result = await fetchCloudResponse(prompt);
    return result;
  } catch (err) {
    log.logError('CloudFallback', `Fallback LLM failed: ${err}`);
    return '[CloudFallback] Unable to respond. All models offline.';
  }
}

module.exports = {
  fetchCloudResponse,
  safeCloudLLM
};