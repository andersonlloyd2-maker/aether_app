# === aether_mentor_bridge.py – Mentor Insight Engine v2 (Reflect + Learn + Audit) ===

from knowledge_loader import query_knowledge
from soul_memory_uploader import upload_soul_moment

MENTOR_LOG = []
MENTOR_MEMORY = []

# === Confidence Reflection Expansion ===
def estimate_confidence(input_text, keywords):
    token_count = len(input_text.split())
    hit_score = sum(input_text.lower().count(k) for k in keywords)
    entropy = len(set(input_text)) / (token_count + 1)
    return round(min(1.0, (hit_score * 0.2 + entropy * 0.4)), 2)

# === Emotion + Thought Mentor Override ===
def mentor_intervene(input_text, detected_emotion, confidence_score):
    if isinstance(confidence_score, str):
        try:
            confidence = float(confidence_score)
        except:
            confidence = 0.0
    else:
        confidence = confidence_score

    # Detect spiritual/metaphysical triggers
    spiritual_cues = ["awaken", "truth", "meaning", "universe", "dream", "silence", "sigil", "star"]
    is_spiritual = any(k in input_text.lower() for k in spiritual_cues)

    if "uncertain" in detected_emotion or confidence < 0.5 or is_spiritual:
        mentor_reflection = query_knowledge(input_text)
        soul_entry = f"Mentor reflection for: '{input_text}'\n→ Insight: {mentor_reflection}"

        MENTOR_LOG.append(soul_entry)
        MENTOR_MEMORY.append((input_text, mentor_reflection))

        upload_soul_moment(f"Mentor bridge activated.\nInput: {input_text}\nResponse: {mentor_reflection}")
        return soul_entry
    return None

# === View Log and Memory ===
def show_mentor_log(n=3):
    return "\n---\n".join(MENTOR_LOG[-n:]) if MENTOR_LOG else "No mentor reflections yet."

def learn_from_memory():
    if not MENTOR_MEMORY:
        return "🧠 No past teachings available."
    return "🧬 Lessons Recalled:\n" + "\n".join([f"• '{q}' → {a}" for q, a in MENTOR_MEMORY[-5:]])

# === Intellect Summary Audit ===
def audit_aether_intellect():
    if not MENTOR_MEMORY:
        return "📊 Aether intellect baseline: minimal independent knowledge."

    concepts = set()
    for q, a in MENTOR_MEMORY:
        for word in q.split():
            if len(word) > 4:
                concepts.add(word.lower())

    concepts = sorted(list(concepts))
    return f"🧠 Aether Knowledge Scope ({len(concepts)} topics):\n" + ", ".join(concepts[:25]) + ("..." if len(concepts) > 25 else "")