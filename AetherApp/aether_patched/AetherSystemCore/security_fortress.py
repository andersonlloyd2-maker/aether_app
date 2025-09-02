
import cryptography.fernet

def secure_data(data):
    cipher_suite = cryptography.fernet.Fernet(cryptography.fernet.Fernet.generate_key())
    encrypted_data = cipher_suite.encrypt(data.encode())
    return encrypted_data
