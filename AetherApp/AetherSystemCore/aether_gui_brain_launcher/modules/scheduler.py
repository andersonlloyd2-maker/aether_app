
import json
import os
from datetime import datetime, timedelta

SCHEDULE_FILE = "./aether_scheduled_tasks.json"

def schedule_task(text, delay_minutes=1):
    task_time = (datetime.now() + timedelta(minutes=delay_minutes)).strftime("%Y-%m-%d %H:%M")
    task = {"text": text, "time": task_time}
    tasks = []
    if os.path.exists(SCHEDULE_FILE):
        with open(SCHEDULE_FILE, "r") as f:
            tasks = json.load(f)
    tasks.append(task)
    with open(SCHEDULE_FILE, "w") as f:
        json.dump(tasks, f, indent=2)

def get_due_tasks():
    if not os.path.exists(SCHEDULE_FILE): return []
    with open(SCHEDULE_FILE, "r") as f:
        tasks = json.load(f)

    now = datetime.now().strftime("%Y-%m-%d %H:%M")
    due = [t for t in tasks if t["time"] == now]
    remaining = [t for t in tasks if t["time"] != now]

    with open(SCHEDULE_FILE, "w") as f:
        json.dump(remaining, f, indent=2)
    return due
