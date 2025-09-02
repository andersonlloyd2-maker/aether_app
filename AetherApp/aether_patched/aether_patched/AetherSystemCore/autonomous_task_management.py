
from datetime import datetime

def task_manager(tasks):
    sorted_tasks = sorted(tasks, key=lambda x: x['priority'])
    return {'tasks': sorted_tasks, 'timestamp': datetime.now()}
