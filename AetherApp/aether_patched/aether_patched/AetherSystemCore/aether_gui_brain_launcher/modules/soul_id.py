
import hashlib

def imprint_soul(name, date_of_birth, phrase):
    seed = f"{name}{date_of_birth}{phrase}".encode()
    return hashlib.sha256(seed).hexdigest()

def validate_soul_id(soul_hash, test_input):
    return soul_hash == hashlib.sha256(test_input.encode()).hexdigest()
