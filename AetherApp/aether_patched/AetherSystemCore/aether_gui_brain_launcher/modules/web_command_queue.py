
import json
import os

command_file = "./external_command_queue.json"

def fetch_external_command():
    if not os.path.exists(command_file):
        return None
    with open(command_file, 'r') as f:
        queue = json.load(f)
    if not queue: return None
    cmd = queue.pop(0)
    with open(command_file, 'w') as f:
        json.dump(queue, f, indent=2)
    return cmd

def queue_external_command(text):
    queue = []
    if os.path.exists(command_file):
        with open(command_file, 'r') as f:
            queue = json.load(f)
    queue.append(text)
    with open(command_file, 'w') as f:
        json.dump(queue, f, indent=2)
