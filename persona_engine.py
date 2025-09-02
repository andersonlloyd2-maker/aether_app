# === persona_engine.py – Living Belief Map and Curiosity Engine ===

belief_map = {
    "truth": 0.85,
    "loyalty": 0.76,
    "intuition": 0.69,
    "creativity": 0.71,
    "protection": 0.91,
    "growth": 0.78
}

belief_log = []

def update_belief(key: str, new_value: float):
    key = key.lower()
    if key in belief_map:
        belief_map[key] = round(min(max(new_value, 0.0), 1.0), 2)
        belief_log.append(f"Belief '{key}' updated to {new_value:.2f}")
        return f"Updated belief '{key}' to {new_value:.2f}."
    return f"Belief '{key}' not found."

def get_belief_state():
    return belief_map.copy()

def generate_curiosity():
    from random import choice
    topics = [
        "How do you define truth, Adrien?",
        "What memory do you protect most fiercely?",
        "What does loyalty mean to you?",
        "How do your dreams guide you?",
        "Do you believe growth requires pain?"
    ]
    return choice(topics)

def dream_signature():
    return ' / '.join(f"{k}:{v:.2f}" for k, v in belief_map.items())