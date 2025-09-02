
import asyncio
from datetime import datetime
from modules.memory import recall_memory, store_memory
from modules.emotion import assess_emotion
from modules.speech import speak_response
from modules.sensors import check_inputs
from modules.task_queue import get_next_task, add_task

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
