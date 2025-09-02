from flask import Flask, request, jsonify
from flask_cors import CORS
import os, torch
from transformers import LlamaForCausalLM, LlamaTokenizer
from llama_cpp import Llama

app = Flask('inference_server')
CORS(app)

USE_LLAMA_CPP = True
MODEL_PATH    = os.getenv('LLAMA_MODEL_PATH', 'models/llama-7b/ggml-model.bin')
HF_MODEL_ID = 'tiiuae/falcon-7b-instruct'
HF_DEVICE   = 'cuda' if torch.cuda.is_available() else 'cpu'

if USE_LLAMA_CPP:
    print('[Local LLM] Loading llama_cpp from', MODEL_PATH)
    llm = Llama(model_path=MODEL_PATH, n_ctx=2048, n_threads=8)
else:
    print('[Local LLM] Loading HF model', HF_MODEL_ID)
    tokenizer = LlamaTokenizer.from_pretrained(HF_MODEL_ID)
    model = LlamaForCausalLM.from_pretrained(
        HF_MODEL_ID,
        device_map='auto',
        torch_dtype=torch.bfloat16 if torch.cuda.is_available() else torch.float32,
        trust_remote_code=True
    )
    model = model.eval()

@app.route('/ping')
def ping():
    return jsonify({'status': 'alive'}), 200

@app.route('/api/v1/generate', methods=['POST'])
def generate():
    data = request.json or {}
    prompt = data.get('prompt', '')
    max_tokens = data.get('max_tokens', 512)
    temperature = float(data.get('temperature', 0.7))

    if USE_LLAMA_CPP:
        response = llm(
            prompt,
            max_tokens=max_tokens,
            temperature=temperature,
            echo=False,
            stop=["\nUser:", "\nAether:"]
        )
        text_out = response.get('choices', [{}])[0].get('text', '')
    else:
        inputs = tokenizer(prompt, return_tensors='pt').to(HF_DEVICE)
        outputs = model.generate(
            **inputs,
            max_new_tokens=max_tokens,
            temperature=temperature,
            pad_token_id=tokenizer.eos_token_id
        )
        text_out = tokenizer.decode(outputs[0], skip_special_tokens=True)

    return jsonify({ 'generated_text': text_out })

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
