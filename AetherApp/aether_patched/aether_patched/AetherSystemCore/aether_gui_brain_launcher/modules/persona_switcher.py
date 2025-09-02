
def set_personality(mode="neutral"):
    tones = {
        "neutral": {"humor": 0.2, "logic": 0.5, "warmth": 0.3},
        "guardian": {"humor": 0.1, "logic": 0.7, "warmth": 0.2},
        "empath": {"humor": 0.3, "logic": 0.2, "warmth": 0.5},
        "sage": {"humor": 0.1, "logic": 0.6, "warmth": 0.3},
    }
    return tones.get(mode, tones["neutral"])
