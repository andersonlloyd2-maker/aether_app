// File: AetherSystemCore/knowledge_ingest.js
const fs = require('fs-extra');
const path = require('path');
const { Configuration, OpenAIApi } = require('openai');
const VectorDB = require('@nsfwzzz/vectordb');

const OPENAI_API_KEY = '';
const INDEX_DIR = path.join(__dirname, 'knowledge_index');
let vectorDB;

async function initDB() {
  if (!vectorDB) {
    await fs.ensureDir(INDEX_DIR);
    vectorDB = new VectorDB({
      location: INDEX_DIR,
      normalize: true,
      chunkSize: 500,
      embedder: async (texts) => {
        if (!OPENAI_API_KEY) {
          return texts.map(() => Array(512).fill(Math.random()));
        }
        const configuration = new Configuration({ apiKey: OPENAI_API_KEY });
        const openai = new OpenAIApi(configuration);
        const embedRes = await openai.createEmbedding({
          model: 'text-embedding-ada-002',
          input: texts
        });
        return embedRes.data.data.map((e) => e.embedding);
      }
    });
    console.log('[Knowledge Ingest] Initialized vector DB at', INDEX_DIR);
  }
}

module.exports = {
  init: async () => {
    await initDB();
  },
  ingest: async (filePath) => {
    await initDB();
    if (!await fs.pathExists(filePath)) {
      return `Error: File not found – ${filePath}`;
    }
    const ext = path.extname(filePath).toLowerCase();
    let rawText;
    if (ext === '.txt' || ext === '.md' || ext === '.json') {
      rawText = await fs.readFile(filePath, 'utf8');
    } else {
      return 'Unsupported file type: ' + ext;
    }
    const tokens = rawText.split(/\s+/);
    const chunks = [];
    for (let i = 0; i < tokens.length; i += 500) {
      chunks.push(tokens.slice(i, i + 500).join(' '));
    }
    for (let i = 0; i < chunks.length; i++) {
      const chunkId = path.basename(filePath) + `_chunk_${i}`;
      await vectorDB.upsertDocuments([{ id: chunkId, text: chunks[i] }]);
    }
    console.log(`[Knowledge Ingest] Ingested ${filePath} → ${chunks.length} chunks`);
    return `Ingested ${filePath} → ${chunks.length} chunks`;
  },
  query: async (prompt, topK = 3) => {
    await initDB();
    const results = await vectorDB.similaritySearch(prompt, { nResults: topK });
    let context = '';
    results.forEach((r, idx) => {
      context += `### Context ${idx+1} (score=${r.score.toFixed(3)}):
${r.text}

`;
    });
    if (!OPENAI_API_KEY) {
      return `Stub: Retrieved ${results.length} chunks.

${context}`;
    }
    const configuration = new Configuration({ apiKey: OPENAI_API_KEY });
    const openai = new OpenAIApi(configuration);
    const completion = await openai.createChatCompletion({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: 'Use the following context to answer the user’s question.' },
        { role: 'system', content: context },
        { role: 'user', content: `Question: ${prompt}` }
      ],
      temperature: 0.7,
      max_tokens: 512
    });
    const answer = completion.data.choices[0].message.content;
    return answer;
  }
};
