
location_context = {}

def embed_location(city, coordinates, historical_fact):
    location_context["city"] = city
    location_context["coordinates"] = coordinates
    location_context["history"] = historical_fact
    return f"📍 Location '{city}' embedded with memory."

def get_location_memory():
    return location_context
