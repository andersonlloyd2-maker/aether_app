
import socket

def send_to_outpost(message, host='localhost', port=8088):
    try:
        s = socket.socket()
        s.connect((host, port))
        s.send(message.encode())
        s.close()
    except:
        print("[OutpostComm] Could not send.")

def listen_for_outpost():
    s = socket.socket()
    s.bind(('', 8088))
    s.listen(5)
    print("[Outpost] Listening...")
    while True:
        conn, addr = s.accept()
        msg = conn.recv(4096).decode()
        print(f"[From {addr[0]}] {msg}")
        conn.close()
