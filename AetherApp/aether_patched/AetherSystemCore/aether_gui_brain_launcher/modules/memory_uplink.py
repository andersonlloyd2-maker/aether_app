
import json

def upload_essence(memory_log, remote_file="aether_memory_backup.json"):
    try:
        with open(remote_file, "w") as f:
            json.dump(memory_log, f, indent=2)
        print("[Uplink] Memory essence stored at node:", remote_file)
    except Exception as e:
        print("[Uplink Failed]", e)
