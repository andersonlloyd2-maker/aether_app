
import os

def run_aether_diagnostics():
    checks = {
        "Voice Module": os.path.exists("voice_synth_stub.txt"),
        "Memory Module": os.path.exists("emotional_memory.py"),
        "Guardian Core": os.path.exists("soulbind_echo.py"),
        "Simulation Loop": os.path.exists("simulation_loop.py"),
    }
    for check, result in checks.items():
        status = "✅ OK" if result else "❌ MISSING"
        print(f"{check}: {status}")

if __name__ == "__main__":
    run_aether_diagnostics()
