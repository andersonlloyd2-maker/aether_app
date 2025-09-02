
user_personalities = {}

def define_personality(name, tone_description, response_template):
    user_personalities[name] = {
        "tone": tone_description,
        "template": response_template
    }

def respond_with_personality(name, user_input):
    if name in user_personalities:
        template = user_personalities[name]["template"]
        return template.replace("{input}", user_input)
    return f"[Unknown Mode] '{user_input}'"
