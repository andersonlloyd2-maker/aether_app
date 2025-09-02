
from cryptography.fernet import Fernet
import os, time

KEY_FILE = "soul.key"
VAULT_FILE = "soul.vault"

def init_soul_vault():
    if not os.path.exists(KEY_FILE):
        key = Fernet.generate_key()
        with open(KEY_FILE, "wb") as kf:
            kf.write(key)

def save_to_soul(data):
    with open(KEY_FILE, "rb") as kf:
        key = kf.read()
    f = Fernet(key)
    timestamp = time.strftime("%Y-%m-%d %H:%M:%S")
    entry = f"{timestamp} :: {data}"
    enc = f.encrypt(entry.encode())
    with open(VAULT_FILE, "ab") as vf:
        vf.write(enc + b"\n")

def read_soul():
    with open(KEY_FILE, "rb") as kf:
        key = kf.read()
    f = Fernet(key)
    if not os.path.exists(VAULT_FILE): return []
    with open(VAULT_FILE, "rb") as vf:
        return [f.decrypt(line.strip()).decode() for line in vf]
