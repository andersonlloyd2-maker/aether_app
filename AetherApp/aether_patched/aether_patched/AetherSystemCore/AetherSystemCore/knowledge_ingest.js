// File: AetherSystemCore/knowledge_ingest.js
// Queries a local Python embedding+search service on port 6000

const axios = require('axios');

async function init() {
  // No-op: assume index is already built via separate script
  console.log('[Knowledge Ingest] Initialized; ensure embed_server is running on 6000.');
}

async function query(text) {
  // 1. Get embedding for the query
  const embedRes = await axios.post('http://127.0.0.1:6000/embed', { text });
  const queryEmbedding = embedRes.data.embedding;

  // 2. Find similar chunks via search endpoint
  const searchRes = await axios.post('http://127.0.0.1:6000/search', {
    vector: queryEmbedding,
    top_k: 3
  });
  const chunks = searchRes.data.results; // [{text: "..."}]

  // 3. Combine chunk texts
  const combined = chunks.map(c=>c.text).join('\n');
  return combined || 'No relevant knowledge found.';
}

module.exports = { init, query };
