
queue = []

def add_task(task):
    queue.append(task)

def get_next_task():
    return queue.pop(0) if queue else None
