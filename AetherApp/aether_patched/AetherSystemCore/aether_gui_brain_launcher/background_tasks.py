
import asyncio
import datetime

async def run_background_tasks():
    await asyncio.sleep(0.5)
    now = datetime.datetime.now().strftime('%H:%M:%S')
    if now.endswith("00"):  # top of the minute
        print(f"[AETHER-BACKGROUND] Diagnostic ping at {now}")
