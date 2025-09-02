from flask import Flask, request, jsonify
from flask_cors import CORS
from transformers import pipeline

app = Flask('emotion_server')
CORS(app)

sentiment_pipeline = pipeline('sentiment-analysis')
emotion_pipeline = pipeline('text-classification', model='j-hartmann/emotion-english-distilroberta-base', return_all_scores=True)

@app.route('/ping')
def ping():
    return jsonify({'status': 'alive'}), 200

@app.route('/analyze', methods=['POST'])
def analyze():
    data = request.json or {}
    text = data.get('text', '')
    if not text:
        return jsonify({'error': 'No text sent'}), 400

    sent_res = sentiment_pipeline(text)[0]
    score = sent_res['score'] if 'score' in sent_res else 0.0
    label = sent_res['label'] if 'label' in sent_res else 'NEUTRAL'

    emo_res = emotion_pipeline(text)[0]
    primary = max(emo_res, key=lambda x: x['score'])['label'].lower()

    return jsonify({
      'sentiment': { 'score': score, 'comparative': 0.0 },
      'detectedEmotions': {
        **{ item['label'].lower(): item['score'] for item in emo_res },
        'primary': primary
      }
    }), 200

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=6001)
