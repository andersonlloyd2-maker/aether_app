
active_users = {}

def register_user(user_id, name):
    active_users[user_id] = {
        "name": name,
        "last_seen": "now",
        "session_state": {}
    }

def update_user_state(user_id, state):
    if user_id in active_users:
        active_users[user_id]["session_state"] = state
