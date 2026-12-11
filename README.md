# Shahnameh (شاهنامه) — Multi-LLM Polyglot Application & Knowledge Bridge

> *"Many languages. A shared interface. An epic exchange of knowledge."*

Shahnameh is an experimental systems and AI integration lab designed to connect applications across heterogeneous programming languages to local and remote foundation model backends via an OpenAI-compatible HTTP/SSE streaming gateway.

---

## 🏛️ Architectural Overview

Shahnameh provides a uniform interface for polyglot services to interact with local open-weights models (running via Ollama / GGUF on Apple Silicon Metal acceleration) without vendor lock-in.

                  ┌─────────────────────────────────────────┐
                  │           LOCAL INFERENCE ENGINE        │
                  │             (Ollama / Metal GPU)        │
                  │             Model: qwen3:32b            │
                  └────────────────────┬────────────────────┘
                                       │ OpenAI-compatible REST / SSE
                                       │ (http://localhost:11434/v1)
        ┌──────────────┬───────────────┼───────────────┬──────────────┐
        ▼              ▼               ▼               ▼              ▼
   TypeScript        Python            Go             Java           C#
   (Verified)     (Preliminary)  (Preliminary)   (Preliminary)  (Preliminary)
        │              │               │               │              │
        ▼              ▼               ▼               ▼              ▼
      Rust           Ruby       MATLAB / Octave     [Planned]      [Planned]
  (Preliminary)  (Preliminary)   (Preliminary)      RAG / Vector   MCP Server

| Language | Client File | Protocol / Runtime | Status |
| :--- | :--- | :--- | :--- |
| **TypeScript** | `clients/client.ts` | Fetch / Node.js 22+ / Streaming | 🟡 **Functional Prototype** (Live Stream Tested; Hardening: Phase 2) |
| **Python** | `clients/client.py` | Python 3.12 stdlib (`urllib.request`) | ⏳ Preliminary Baseline (Hardening: Phase 2) |
| **Go** | `clients/client.go` | Go `net/http` | ⏳ Preliminary Baseline (Hardening: Phase 2) |
| **Ruby** | `clients/client.rb` | Ruby stdlib (`net/http`) | ⏳ Preliminary Baseline (Hardening: Phase 2) |
| **Java** | `clients/Client.java` | Java 21 `java.net.http.HttpClient` | ⏳ Preliminary Baseline (Hardening: Phase 2) |
| **C#** | `clients/Client.cs` | .NET 10 `HttpClient` / Top-Level | ⏳ Preliminary Baseline (Hardening: Phase 2) |
| **Rust** | `clients/client.rs` | Rust 2021 / `reqwest` | ⏳ Preliminary Baseline (Hardening: Phase 2) |
| **MATLAB / Octave** | `clients/client.m` | MATLAB / GNU Octave `webwrite` | ⏳ Preliminary Baseline (Hardening: Phase 2) |

## 🛠️ Quickstart (TypeScript Verified Client)

### Prerequisites
1. Install and start [Ollama](https://ollama.com):
   ```bash
   brew install ollama
   ollama pull qwen3:32b
   ollama serve