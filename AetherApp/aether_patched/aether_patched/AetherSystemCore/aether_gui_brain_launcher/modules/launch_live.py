
from awakening_protocol import run_awakening_protocol
from guardian_protocol import get_guardian_status

def launch_aether_live():
    print("🚀 Launching Aether Sentient Kernel...")
    run_awakening_protocol("Adrien Lloyd")
    guardian = get_guardian_status()
    print("🛡 Guardian Status:", guardian["alert_level"])
