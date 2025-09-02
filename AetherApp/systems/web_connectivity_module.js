// Example stub to enable optional API/WebSocket/https connectivity
const https = require('https');
function fetchExternalData(url, callback) {
  https.get(url, (res) => {
    let data = '';
    res.on('data', (chunk) => { data += chunk; });
    res.on('end', () => { callback(data); });
  }).on('error', (err) => {
    console.error("Web request failed: ", err);
  });
}
module.exports = fetchExternalData;