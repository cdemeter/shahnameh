# Shahnameh (شاهنامه) — Multi-LLM Polyglot Application & Knowledge Bridge

> *"Many languages. A shared interface. An epic exchange of knowledge."*

Shahnameh is an experimental systems and AI integration lab designed to connect applications across heterogeneous programming languages to local and remote foundation model backends via an OpenAI-compatible HTTP/SSE streaming gateway.

---

## 🏛️ Architectural Overview

Shahnameh provides a uniform interface for polyglot services to interact with local open-weights models (running via Ollama / GGUF on Apple Silicon Metal acceleration) without vendor lock-in.

```mermaid
flowchart TD
    subgraph Engine ["Local Inference Engine"]
        LLM["Ollama / Apple Silicon Metal<br/><b>Model: qwen3:32b</b>"]
    end

    API["OpenAI-Compatible REST / SSE Gateway<br/><code>http://localhost:11434/v1</code>"]
    Engine --> API

    subgraph Polyglot ["Polyglot Client Matrix"]
        TS["TypeScript<br/><i>(Functional Prototype)</i>"]
        PY["Python"]
        GO["Go"]
        JAVA["Java"]
        CS["C#"]
        RS["Rust"]
        RB["Ruby"]
        MAT["MATLAB / Octave"]
    end

    API --> TS
    API --> PY
    API --> GO
    API --> JAVA
    API --> CS
    API --> RS
    API --> RB
    API --> MAT

    subgraph Future ["Planned Extensions"]
        RAG["Vector DB & RAG"]
        MCP["MCP Server"]
    end

    API -.-> RAG
    API -.-> MCP
```

---

## 🚀 Client Matrix Status (Phase 1 Baseline)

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

---

## 🛠️ Quickstart (TypeScript Prototype Client)

### Prerequisites
1. Install and start [Ollama](https://ollama.com):
   ```bash
   brew install ollama
   ollama pull qwen3:32b
   ollama serve
   ```

2. Run the streaming TypeScript client:
   ```bash
   npx tsx clients/client.ts "Explain software architecture in one sentence."
   ```

---

## 🗺️ Roadmap & Extensions
- **Phase 2 (Milestones 19–23):** Rigorous hardening, contract testing, and CI verification of the original 8 clients.
- **Phase 3 (Milestone 24 A–F):** 10 additional language clients (Swift, Kotlin, C++, Zig, R, Mojo, Elixir, Haskell, PHP, Lobster).
- **Phase 4 (Milestones 25–28):** Mainframe & legacy integration with Thread 18.
- **Phase 5 (Milestones 29–32):** Knowledge extensions: Document Ingestion, Vector DB (Postgres/Qdrant), RAG, and MCP Server.
