
from collections import Counter
import json

def evolve_memory_from_log(file="aether_scheduled_tasks.json"):
    with open(file, "r") as f:
        tasks = json.load(f)
    task_texts = [t["text"].lower() for t in tasks]
    common = Counter(task_texts).most_common(3)
    return [c[0] for c in common]
