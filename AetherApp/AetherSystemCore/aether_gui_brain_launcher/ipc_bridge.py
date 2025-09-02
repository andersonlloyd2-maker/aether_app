
import asyncio
import websockets
import json

connected = set()

async def handler(websocket, path):
    print("[IPC] New GUI connected.")
    connected.add(websocket)
    try:
        async for message in websocket:
            print("[GUI] -->", message)
    except:
        pass
    finally:
        connected.remove(websocket)

async def send_to_gui(data):
    if connected:
        await asyncio.wait([ws.send(json.dumps(data)) for ws in connected])

# Expose method for use in AI brain
def broadcast(data):
    asyncio.run(send_to_gui(data))

async def main():
    print("[IPC] WebSocket bridge online at ws://localhost:8765")
    async with websockets.serve(handler, "localhost", 8765):
        await asyncio.Future()

if __name__ == "__main__":
    asyncio.run(main())
