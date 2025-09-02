
import random
import asyncio

async def check_webcam_trigger():
    await asyncio.sleep(0.5)
    # Simulated webcam AI vision trigger
    simulated_input = random.choice(["", "", "", "motion detected", "face found"])
    return simulated_input
