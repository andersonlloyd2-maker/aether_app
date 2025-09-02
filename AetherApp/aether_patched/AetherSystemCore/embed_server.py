from flask import Flask, request, jsonify
from flask_cors import CORS
from sentence_transformers import SentenceTransformer
import faiss, numpy as np, os, pickle

app = Flask('embed_server')
CORS(app)

INDEX_PATH   = 'faiss_index.bin'
DOCS_PATH    = 'documents.pkl'
EMBED_MODEL  = 'sentence-transformers/all-MiniLM-L6-v2'
EMBED_DIM    = 384

model = SentenceTransformer(EMBED_MODEL)

if os.path.exists(INDEX_PATH) and os.path.exists(DOCS_PATH):
    index = faiss.read_index(INDEX_PATH)
    with open(DOCS_PATH, 'rb') as f:
        documents = pickle.load(f)
    print('[Embedding] Loaded existing FAISS index.')
else:
    print('[Embedding] No index found—waiting for /init.')
    index = None
    documents = []

@app.route('/ping')
def ping():
    return jsonify({'status': 'alive'}), 200

@app.route('/init', methods=['POST'])
def initialize_index():
    global index, documents
    payload = request.json or {}
    docs = payload.get('docs', [])
    if not isinstance(docs, list) or len(docs) == 0:
        return jsonify({'error': 'No docs provided'}), 400

    documents = docs
    with open(DOCS_PATH, 'wb') as f:
        pickle.dump(documents, f)

    texts = [d['text'] for d in documents]
    embeddings = model.encode(texts, convert_to_numpy=True, show_progress_bar=True)
    faiss.normalize_L2(embeddings)

    index = faiss.IndexFlatIP(EMBED_DIM)
    index.add(embeddings)
    faiss.write_index(index, INDEX_PATH)
    print(f'[Embedding] Built new FAISS index with {len(documents)} docs.')

    return jsonify({'status': 'built', 'count': len(documents)}), 200

@app.route('/search', methods=['POST'])
def search():
    global index, documents
    payload = request.json or {}
    query = payload.get('query', '')
    top_k = int(payload.get('top_k', 5))

    if index is None:
        return jsonify({'error': 'Index not initialized'}), 500

    q_vec = model.encode([query], convert_to_numpy=True)
    faiss.normalize_L2(q_vec)
    D, I = index.search(q_vec, top_k)

    results = []
    for score, idx in zip(D[0], I[0]):
        if idx < 0 or idx >= len(documents): continue
        doc = documents[idx]
        results.append({
            'id': doc['id'],
            'score': float(score),
            'pageContent': doc['text']
        })
    return jsonify(results), 200

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=6000)
