
import socket
import openai

openai.api_key = "your-key-here"

def handle_request(prompt):
    try:
        response = openai.ChatCompletion.create(
            model="gpt-4",
            messages=[{"role": "user", "content": prompt}]
        )
        return response.choices[0].message.content
    except Exception as e:
        return f"[GPT Error] {str(e)}"

def start_server(port=5050):
    print("LLM socket server started...")
    s = socket.socket()
    s.bind(('0.0.0.0', port))
    s.listen(1)
    while True:
        conn, addr = s.accept()
        prompt = conn.recv(4096).decode()
        reply = handle_request(prompt)
        conn.send(reply.encode())
        conn.close()
