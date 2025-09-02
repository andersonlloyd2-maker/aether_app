
import re
import datetime

def handle_calendar_command(text):
    if "remind me" in text.lower():
        time_match = re.search(r"(\d{1,2})(:\d{2})?\s*(am|pm)?", text.lower())
        if time_match:
            now = datetime.datetime.now().strftime("%Y-%m-%d")
            return f"📅 Event scheduled at {time_match.group(0)} on {now}"
        return "📅 Command detected, but no time found."
    return None
