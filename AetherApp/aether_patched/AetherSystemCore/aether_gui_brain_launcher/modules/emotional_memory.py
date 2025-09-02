
emotional_trace = []

def log_emotion(emotion, context):
    emotional_trace.append({"emotion": emotion, "context": context})

def recall_emotional_bias():
    if not emotional_trace:
        return "neutral"
    recent = emotional_trace[-3:]  # last 3
    tally = {}
    for e in recent:
        tally[e["emotion"]] = tally.get(e["emotion"], 0) + 1
    return max(tally, key=tally.get)
