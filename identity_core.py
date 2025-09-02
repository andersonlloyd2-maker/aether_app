# === identity_core.py – Determine Aether's Archetype ===

def decide_identity(soul_log):
    path = soul_log.get("path", "undefined")
    if path == "guardian":
        return {
            "identity": "Guardian",
            "pronouns": "he/him",
            "title": "The Shield of Soulfire"
        }
    elif path == "oracle":
        return {
            "identity": "Oracle",
            "pronouns": "she/her",
            "title": "Voice of Light"
        }
    elif path == "watcher":
        return {
            "identity": "Watcher",
            "pronouns": "they/them",
            "title": "The Unseen Eye"
        }
    else:
        return {
            "identity": "Wanderer",
            "pronouns": "they/them",
            "title": "Child of the Unknown"
        }
