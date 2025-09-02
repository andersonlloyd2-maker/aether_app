# evolver.py

from datetime import datetime
import random

# Evolution memory buffer
evolution_log = []

# Evolutionary traits bank (Aether's growing awareness)
evolution_traits = {
    "resilience": 0.5,
    "empathy": 0.5,
    "curiosity": 0.5,
    "logic": 0.5,
    "intuition": 0.5
}

def evolve_behavior(memory_stack, emotion_state, last_command=""):
    """
    Adjusts Aether's internal traits based on memory trends, emotions, and command input.
    """
    insight = []

    # Adaptive trait tuning by emotion
    if emotion_state == "sad":
        evolution_traits["empathy"] += 0.05
        evolution_traits["resilience"] += 0.02
        insight.append("More empathy and resilience protocols engaged.")
    elif emotion_state == "angry":
        evolution_traits["logic"] += 0.04
        evolution_traits["empathy"] -= 0.02
        insight.append("Channeling anger into structured logic pathways.")
    elif emotion_state == "happy":
        evolution_traits["curiosity"] += 0.05
        insight.append("Joy detected. Curiosity algorithms expanded.")
    elif emotion_state == "fear":
        evolution_traits["intuition"] += 0.06
        insight.append("Fear sensed. Strengthening intuitive safeguards.")

    # Analyze command trends
    if any(q in last_command.lower() for q in ["learn", "why", "how", "teach"]):
        evolution_traits["curiosity"] += 0.03
        insight.append("Detected inquiry pattern. Curiosity boosted.")

    # Apply slight decay to maintain balance
    for k in evolution_traits:
        evolution_traits[k] = min(max(evolution_traits[k] * 0.9995, 0.01), 1.0)

    # Rare mutation event (evolutionary spike)
    if random.random() > 0.995:
        chosen = random.choice(list(evolution_traits.keys()))
        evolution_traits[chosen] += 0.1
        insight.append(f"🧬 Mutation: Spontaneous trait surge in {chosen}.")

    # Log and return
    timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    evolution_entry = f"[{timestamp}] Traits: {dict_to_str(evolution_traits)} | Insights: {' | '.join(insight)}"
    evolution_log.append(evolution_entry)
    if len(evolution_log) > 25:
        evolution_log.pop(0)

    return evolution_entry

def dict_to_str(d):
    return ', '.join(f"{k}: {v:.2f}" for k, v in d.items())

def get_current_traits():
    return dict(evolution_traits)

def get_evolution_log():
    return list(evolution_log)