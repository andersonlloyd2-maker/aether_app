import os, subprocess, flask
from flask_cors import CORS
from flask import request, jsonify

app = flask.Flask('local_model_server')
CORS(app)

LLAMA_CMD = os.getenv('LLAMA_CMD', 'llama')

@app.route('/ping')
def ping():
    return jsonify({'status': 'alive'}), 200

@app.route('/api/v1/generate', methods=['POST'])
def generate():
    data = request.get_json() or {}
    prompt = data.get('prompt', '')
    max_tokens = data.get('max_tokens', 512)
    temperature = data.get('temperature', 0.7)

    cmd = [
        LLAMA_CMD,
        '--model', 'models/ggml-model.bin',
        '--temp', str(temperature),
        '--n', str(max_tokens),
        '--ignore-eos',
        '--prompt', prompt
    ]

    try:
        output = subprocess.check_output(cmd, stderr=subprocess.STDOUT, text=True)
        return jsonify({'generated_text': output})
    except subprocess.CalledProcessError as e:
        return jsonify({'generated_text': '', 'error': e.output}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
