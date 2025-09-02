
import subprocess
import platform

def start_aether():
    if platform.system() == "Windows":
        subprocess.Popen(["npm", "start"], cwd="./AetherApp/AetherSystemCore", shell=True)
    else:
        subprocess.Popen(["npm", "start"], cwd="./AetherApp/AetherSystemCore")

if __name__ == "__main__":
    print("Launching Aether Total Core...")
    start_aether()
