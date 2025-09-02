
import socket
import threading

nodes = []

def broadcast_message(msg):
    for ip in nodes:
        try:
            s = socket.socket()
            s.connect((ip, 6060))
            s.send(msg.encode())
            s.close()
        except:
            pass

def start_node_listener():
    def handler():
        s = socket.socket()
        s.bind(('', 6060))
        s.listen(5)
        print("LAN sync ready...")
        while True:
            conn, addr = s.accept()
            msg = conn.recv(4096).decode()
            print(f"[SYNC] {addr[0]} >> {msg}")
            conn.close()
    thread = threading.Thread(target=handler)
    thread.start()
