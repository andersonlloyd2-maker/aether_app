
import random

aether_profile = {
    "empathy": 0.7,
    "logic": 0.9,
    "sarcasm": 0.1,
    "assertiveness": 0.5
}

def tune_response(response):
    if aether_profile["sarcasm"] > 0.6:
        return response + " (obviously...)"
    if aether_profile["empathy"] > 0.6:
        return "I understand. " + response
    if aether_profile["logic"] > 0.8:
        return response + " This conclusion is based on optimal reasoning."
    return response
