
def generate_response(input_text, mode="guardian"):
    if mode == "guardian":
        return f"🛡 I stand watch. '{input_text}' has been registered and safeguarded."
    elif mode == "sage":
        return f"📚 In reflection, '{input_text}' echoes across thought."
    elif mode == "empath":
        return f"💖 I feel what you feel. '{input_text}' matters deeply to me."
    return "🧠 Default response channel activated."
