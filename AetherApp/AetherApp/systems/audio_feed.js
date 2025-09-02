// Audio feed stub
try {
  require('node-record-lpcm16');
  console.log('[System] audio_feed module loaded.');
} catch (e) {
  console.warn('[System] audio_feed: node-record-lpcm16 not found; running stub.');
}
console.log('[System] audio_feed initialized.');
