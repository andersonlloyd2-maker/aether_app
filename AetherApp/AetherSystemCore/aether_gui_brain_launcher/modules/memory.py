
import json
import os

log_file = './aether_memory.json'

def store_memory(user_input, response):
    memory = []
    if os.path.exists(log_file):
        with open(log_file, 'r') as f:
            memory = json.load(f)
    memory.append({"input": user_input, "response": response})
    with open(log_file, 'w') as f:
        json.dump(memory, f, indent=2)

def recall_memory(user_input):
    if not os.path.exists(log_file): return None
    with open(log_file, 'r') as f:
        memory = json.load(f)
    matches = [m for m in memory if user_input.lower() in m['input'].lower()]
    return matches[-1]['response'] if matches else None
