
def auto_chain(task):
    logic = {
        "scan": "analyze results",
        "fetch": "validate file",
        "search": "summarize info"
    }
    for key in logic:
        if key in task.lower():
            return logic[key]
    return None
