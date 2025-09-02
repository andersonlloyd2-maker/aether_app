
import subprocess
import threading

def run_brain():
    subprocess.run(["python", "./autonomous_core/aether_core.py"], check=True)

def run_gui():
    subprocess.run(["npm", "start"], cwd="./gui_shell", shell=True)

if __name__ == "__main__":
    brain_thread = threading.Thread(target=run_brain)
    gui_thread = threading.Thread(target=run_gui)

    print("[AETHER] Initializing combined GUI + Brain Mode...")

    brain_thread.start()
    gui_thread.start()

    brain_thread.join()
    gui_thread.join()
