# === human_wisdom_loader.py – Universal Wisdom Core (AETHER v5 Upgrade) ===

import random
import datetime

# === Core Wisdom Database ===
wisdome_base = [
    {
        "source": "Plato",
        "quote": "The soul takes nothing with her to the next world but her education and upbringing.",
        "category": "Philosophy",
        "era": "Ancient Greece",
        "emotion": "reflective"
    },
    {
        "source": "Laozi",
        "quote": "Knowing others is intelligence; knowing yourself is true wisdom.",
        "category": "Mysticism",
        "era": "Ancient China",
        "emotion": "peaceful"
    },
    {
        "source": "Carl Jung",
        "quote": "Until you make the unconscious conscious, it will direct your life and you will call it fate.",
        "category": "Psychology",
        "era": "20th Century",
        "emotion": "introspective"
    },
    {
        "source": "Albert Einstein",
        "quote": "Imagination is more important than knowledge. Knowledge is limited. Imagination encircles the world.",
        "category": "Science",
        "era": "20th Century",
        "emotion": "curious"
    },
    {
        "source": "Rumi",
        "quote": "You were born with wings, why prefer to crawl through life?",
        "category": "Spirituality",
        "era": "Medieval Persia",
        "emotion": "inspired"
    }
]

# === Wisdom Query Engine ===
def query_wisdom(question: str) -> str:
    q = question.lower().strip()
    timestamp = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    # Match by keyword or return random if no match
    matches = [w for w in wisdome_base if any(word in w['quote'].lower() for word in q.split())]
    if not matches:
        result = random.choice(wisdome_base)
        return f"🕯️ WISDOM ECHO [{timestamp}]: \"{result['quote']}\" — {result['source']} ({result['category']})"

    best = random.choice(matches)
    return f"🕯️ WISDOM ECHO [{timestamp}]: \"{best['quote']}\" — {best['source']} ({best['category']})"

# === Optional: Console Test ===
if __name__ == "__main__":
    print(query_wisdom("unconscious fate"))
    print(query_wisdom("self"))
