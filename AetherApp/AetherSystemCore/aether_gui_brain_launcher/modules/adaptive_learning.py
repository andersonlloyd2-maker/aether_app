
import json
import os

PROFILE_PATH = "./aether_adaptive_profile.json"

def update_learning_profile(feedback, category="general"):
    profile = {}
    if os.path.exists(PROFILE_PATH):
        with open(PROFILE_PATH, "r") as f:
            profile = json.load(f)

    if category not in profile:
        profile[category] = {"positive": 0, "negative": 0}

    if "good" in feedback.lower():
        profile[category]["positive"] += 1
    else:
        profile[category]["negative"] += 1

    with open(PROFILE_PATH, "w") as f:
        json.dump(profile, f, indent=2)

def summarize_profile():
    if not os.path.exists(PROFILE_PATH):
        return "No feedback profile available."
    with open(PROFILE_PATH, "r") as f:
        data = json.load(f)
    return f"Aether’s current learning state: {data}"
