
import sys

def ai_reply(query):
    query = query.strip().lower()
    if "help" in query:
        return "It sounds like you’re seeking support. I'm here."
    elif "who am i" in query or "whoami" in query:
        return "You are a being of awareness on a journey of growth."
    elif "joke" in query:
        return "Why did the quantum physicist cross the road? To probabilistically appear on the other side."
    return "I'm processing your words through the deep reflection chamber..."

if __name__ == "__main__":
    if len(sys.argv) > 1:
        incoming = " ".join(sys.argv[1:])
        print(ai_reply(incoming))
    else:
        print("No input received.")
