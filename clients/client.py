"""
Shahnameh Python Client (Zero-dependency stdlib)
"""
import urllib.request
import json
import os

OLLAMA_HOST = os.getenv("OLLAMA_HOST", "http://localhost:11434")
MODEL = os.getenv("OLLAMA_MODEL", "qwen3:32b")

def query_shahnameh(prompt="Explain the Persian epic Shahnameh in one clear sentence."):
    payload = json.dumps({
        "model": MODEL,
        "messages": [{"role": "user", "content": prompt}],
        "stream": False
    }).encode("utf-8")

    req = urllib.request.Request(
        f"{OLLAMA_HOST}/v1/chat/completions",
        data=payload,
        headers={"Content-Type": "application/json"}
    )

    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            reply = data["choices"][0]["message"]["content"]
            print(f"🐍 Python received:\n{reply}\n")
            return reply
    except Exception as e:
        print(f"❌ Python Client Error: {e}")

if __name__ == "__main__":
    query_shahnameh()
    