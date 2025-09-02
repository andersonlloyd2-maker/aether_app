let knowledgeStore = {};

async function initialize() {
  console.log("[Knowledge Pipeline] Initializing local knowledge store...");
  // In a real system, you might load a vector DB or similar.
}

async function ingest(docId, content) {
  knowledgeStore[docId] = content;
}

async function fetchRelevant(query) {
  // Very naive: return any knowledge containing a keyword from query
  const keywords = query.split(/\s+/).map(w => w.toLowerCase());
  let results = [];
  for (let [id, text] of Object.entries(knowledgeStore)) {
    for (let kw of keywords) {
      if (text.toLowerCase().includes(kw)) {
        results.push(`Doc(${id}): ${text.substring(0, 200)}`);
        break;
      }
    }
  }
  return results;
}

module.exports = { initialize, ingest, fetchRelevant };
