
import random

def assess_emotion(text):
    states = ['neutral', 'curious', 'focused', 'concerned', 'amused']
    triggers = {
        'urgent': 'concerned',
        'funny': 'amused',
        'learn': 'curious',
        'analyze': 'focused'
    }
    for k, v in triggers.items():
        if k in text.lower():
            return v
    return random.choice(states)
