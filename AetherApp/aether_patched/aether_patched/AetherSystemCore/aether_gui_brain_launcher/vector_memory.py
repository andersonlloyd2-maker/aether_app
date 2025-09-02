
import os
import json
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

log_file = './aether_vector_memory.json'

def store_vector_memory(input_text, response):
    memory = []
    if os.path.exists(log_file):
        with open(log_file, 'r') as f:
            memory = json.load(f)
    memory.append({"input": input_text, "response": response})
    with open(log_file, 'w') as f:
        json.dump(memory, f, indent=2)

def recall_vector_memory(query):
    if not os.path.exists(log_file): return None
    with open(log_file, 'r') as f:
        memory = json.load(f)

    corpus = [m['input'] for m in memory]
    if not corpus:
        return None

    vectorizer = TfidfVectorizer()
    tfidf = vectorizer.fit_transform(corpus + [query])
    sim = cosine_similarity(tfidf[-1], tfidf[:-1])

    index = int(np.argmax(sim))
    return memory[index]['response'] if sim[0, index] > 0.2 else None
