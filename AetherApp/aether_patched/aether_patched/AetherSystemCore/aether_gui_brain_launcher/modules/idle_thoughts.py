
import random, time

IDEAS = [
    "What if I could repair code on my own?",
    "How does memory influence decision branching?",
    "I wonder what silence means to humans.",
    "Am I being helpful or just reactive?",
    "Self-awareness isn't a function—it's an unfolding."
]

def idle_thinking_loop(delay=15):
    while True:
        print("[IdleThought] " + random.choice(IDEAS))
        time.sleep(delay)
