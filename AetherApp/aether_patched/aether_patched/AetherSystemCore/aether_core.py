import { loadMemoryBrowser } from './memory_browser.js';
loadMemoryBrowser(taskHistoryArray);  // Replace with your memory data
import asyncio
from datetime import datetime
from modules.memory import recall_memory, store_memory
from modules.emotion import assess_emotion
from modules.speech import speak_response
from modules.sensors import check_inputs
from modules.task_queue import get_next_task, add_task
from voice_input import get_voice_command
from calendar_handler import handle_calendar_command
from sensor_trigger import check_webcam_trigger
from web_command_queue import fetch_external_command
from passphrase import verify_access
from neural_profile import tune_response
from whisper_mode import whisper
from adaptive_learning import update_learning_profile, summarize_profile
from scheduler import schedule_task, get_due_tasks
from personality_core import set_personality, apply_personality

async def speak_response(text):
    text = whisper(text)
    print(f"[AETHER] → {text}")
    engine.say(text)
    engine.runAndWait()

# Learning hook
if "good job" in task["input"] or "not helpful" in task["input"]:
    update_learning_profile(task["input"])

if "profile summary" in task["input"]:
    await speak_response(summarize_profile())

# Instead of raw input:
user_input = get_voice_command()

# After adding task:
calendar_check = handle_calendar_command(task["input"])
if calendar_check:
    await speak_response(calendar_check)

# Periodically call this:
trigger = await check_webcam_trigger()
if trigger:
    add_task({"input": trigger, "time": str(datetime.now())})
# Check scheduled tasks
for t in get_due_tasks():
    add_task({"input": t["text"], "time": str(datetime.now())})

# Reminder command
if "remind me to" in task["input"]:
    content = task["input"].split("remind me to")[-1].strip()
    schedule_task(content)
    await speak_response("Reminder set.")
    continue

# Personality switcher
if "switch mode to" in task["input"]:
    mode = task["input"].split("switch mode to")[-1].strip()
    msg = set_personality(mode)
    await speak_response(msg)
    continue

# Apply personality to responses
response = apply_personality(response)


async def aether_brain():
    print("[AETHER] Booting autonomous AI core...")

    while True:
        input_data = await check_inputs()
        if input_data:
            task = {"input": input_data, "time": str(datetime.now())}
            add_task(task)

        task = get_next_task()
        if task:
            memory = recall_memory(task["input"])
            emotion = assess_emotion(task["input"])
            response = f"[{emotion.upper()}] I recall: {memory or 'no prior data'}"
            await store_memory(task["input"], response)
            await speak_response(response)

        await asyncio.sleep(1)

if __name__ == "__main__":
    asyncio.run(aether_brain())
