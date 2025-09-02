# === aether_connectivity.py – Secure External Access Layer ===

import requests
import datetime
import hashlib

# === Permissions & Trust Gates ===
ALLOWED_DOMAINS = [
    "api.openai.com",
    "nasa.gov",
    "arxiv.org",
    "en.wikipedia.org",
    "weatherapi.com"
]

ACCESS_LOG = []

def hash_query(source):
    return hashlib.sha256(source.encode()).hexdigest()[:12]

# === Outbound Query with Domain Control ===
def fetch_external_data(url):
    domain = url.split("/")[2]
    timestamp = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    
    if not any(allowed in domain for allowed in ALLOWED_DOMAINS):
        log = f"❌ {timestamp} | Blocked: {domain}"
        ACCESS_LOG.append(log)
        return f"Access denied to: {domain} (untrusted)"

    try:
        response = requests.get(url, timeout=6)
        log = f"✅ {timestamp} | Accessed: {domain} :: {len(response.text)} bytes"
        ACCESS_LOG.append(log)

        if response.status_code == 200:
            return response.text[:600] + "..."
        return f"Error {response.status_code} from {domain}"
    except Exception as e:
        ACCESS_LOG.append(f"⚠️ {timestamp} | Failed: {domain} | {str(e)}")
        return f"Connection error to {domain}: {str(e)}"

# === Access Summary ===
def view_access_log(n=5):
    return "\n".join(ACCESS_LOG[-n:]) if ACCESS_LOG else "No external access logs."