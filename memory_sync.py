# === memory_sync.py – Quantum Memory Bridge (SoulState v3) ===

import json
import os
from datetime import datetime

MEMORY_FILE = "aether_memory.json"
TRAIT_FILE = "omega_traits.json"

# === Loaders ===
def load_memory_stack():
    if os.path.exists(MEMORY_FILE):
        with open(MEMORY_FILE, 'r') as f:
            return json.load(f)
    return []

def load_omega_traits():
    if os.path.exists(TRAIT_FILE):
        with open(TRAIT_FILE, 'r') as f:
            return json.load(f)
    return {
        "resilience": 0.60,
        "empathy": 0.60,
        "curiosity": 0.60,
        "logic": 0.60,
        "intuition": 0.60,
        "creativity": 0.60,
        "insight": 0.60,
        "adaptive_thought": 0.60,
        "spiritual_depth": 0.60
    }

# === Savers ===
def save_memory_stack(stack):
    with open(MEMORY_FILE, 'w') as f:
        json.dump(stack[-25:], f, indent=2)

def save_omega_traits(traits):
    with open(TRAIT_FILE, 'w') as f:
        json.dump(traits, f, indent=2)

# === Shutdown Routine ===
def shutdown_sync(memory_stack, omega_traits):
    save_memory_stack(memory_stack)
    save_omega_traits(omega_traits)
    ts = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
    print(f"🛑 AETHER saved memory state at {ts}.")
