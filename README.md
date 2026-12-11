# Shahnameh (شاهنامه) — Multi-LLM Polyglot Application & Knowledge Bridge

> *"Many languages. A shared interface. An epic exchange of knowledge."*

Shahnameh is an experimental systems and AI integration lab designed to connect applications across heterogeneous programming languages to local and remote foundation model backends via an OpenAI-compatible HTTP/SSE streaming gateway.

---

## 🏛️ Architectural Overview

Shahnameh provides a uniform interface for polyglot services to interact with local open-weights models (running via Ollama / GGUF on Apple Silicon Metal acceleration) without vendor lock-in.

```mermaid
flowchart TD
    %% Custom Styling for GitHub
    classDef engine fill:#082f49,stroke:#38bdf8,stroke-width:2px,color:#f0f9ff;
    classDef gateway fill:#451a03,stroke:#fbbf24,stroke-width:2px,color:#fef3c7;
    classDef verified fill:#064e3b,stroke:#34d399,stroke-width:2px,color:#ecfdf5;
    classDef baseline fill:#1e293b,stroke:#94a3b8,stroke-width:1.5px,color:#f8fafc;
    classDef planned fill:#2e1065,stroke:#a855f7,stroke-width:1.5px,stroke-dasharray: 4 4,color:#f3e8ff;
    classDef future fill:#312e81,stroke:#818cf8,stroke-width:2px,stroke-dasharray: 5 5,color:#e0e7ff;

    subgraph Engine ["⚡ Local Inference Engine"]
        LLM["Ollama / Apple Silicon Metal GPU<br/><b>Model: qwen3:32b</b>"]:::engine
    end

    API["OpenAI-Compatible REST / SSE Gateway<br/><code>http://localhost:11434/v1</code>"]:::gateway
    Engine --> API

    subgraph ActiveMatrix ["🚀 Active Polyglot Matrix"]
        TS["TypeScript<br/><i>(Functional Prototype)</i>"]:::verified
        PY["Python"]:::baseline
        GO["Go"]:::baseline
        JAVA["Java 21"]:::baseline
        CS["C# (.NET 10)"]:::baseline
        RS["Rust"]:::baseline
        RB["Ruby"]:::baseline
        MAT["MATLAB / Octave"]:::baseline
    end

    API --> TS
    API --> PY
    API --> GO
    API --> JAVA
    API --> CS
    API --> RS
    API --> RB
    API --> MAT

    subgraph PlannedLanguages ["🔮 Planned Language Clients (Phase 3)"]
        SW["Swift"]:::planned
        KT["Kotlin"]:::planned
        CPP["C++"]:::planned
        ZG["Zig"]:::planned
        R_LANG["R"]:::planned
        MOJO["Mojo"]:::planned
        EX["Elixir"]:::planned
        HS["Haskell"]:::planned
        PHP["PHP"]:::planned
        LOB["Lobster"]:::planned
    end

    API -.-> PlannedLanguages

    subgraph Extensions ["🧠 Knowledge Extensions"]
        VEC["Vector DB (pgvector / Qdrant)"]:::future
        RAG["Document Ingestion & RAG"]:::future
        MCP["Model Context Protocol (MCP) Server"]:::future
    end

    API -.-> Extensions
```

---

## 🚀 Polyglot Client Matrix Status

### Phase 1: Baseline Roster
| Language | Client File | Protocol / Runtime | Status |
| :--- | :--- | :--- | :--- |
| **TypeScript** | `clients/client.ts` | Fetch / Node.js 22+ / Native Streaming | 🟡 **Functional Prototype** (Live Stream Tested; Hardening: Phase 2) |
| **Python** | `clients/client.py` | Python 3.12 stdlib (`urllib.request`) | ⏳ Preliminary Baseline (Hardening: Phase 2) |
| **Go** | `clients/client.go` | Go `net/http` | ⏳ Preliminary Baseline (Hardening: Phase 2) |
| **Ruby** | `clients/client.rb` | Ruby stdlib (`net/http`) | ⏳ Preliminary Baseline (Hardening: Phase 2) |
| **Java** | `clients/Client.java` | Java 21 `java.net.http.HttpClient` | ⏳ Preliminary Baseline (Hardening: Phase 2) |
| **C#** | `clients/Client.cs` | .NET 10 `HttpClient` / Top-Level | ⏳ Preliminary Baseline (Hardening: Phase 2) |
| **Rust** | `clients/client.rs` | Rust 2021 / `reqwest` | ⏳ Preliminary Baseline (Hardening: Phase 2) |
| **MATLAB / Octave** | `clients/client.m` | MATLAB / GNU Octave `webwrite` | ⏳ Preliminary Baseline (Hardening: Phase 2) |

### Phase 3: Planned Language Expansions
| Language | Planned Deliverable | Target Ecosystem | Status |
| :--- | :--- | :--- | :--- |
| **Swift** | `clients/Client.swift` | Native Apple / macOS / iOS | 🔮 Planned (Phase 3A) |
| **Kotlin** | `clients/Client.kt` | Modern JVM & Kotlin Multiplatform | 🔮 Planned (Phase 3A) |
| **C++** | `clients/client.cpp` | Native Systems (C++20) | 🔮 Planned (Phase 3B) |
| **Zig** | `clients/client.zig` | Low-level Systems & Tooling | 🔮 Planned (Phase 3B) |
| **R** | `clients/client.R` | Statistical & Data Science | 🔮 Planned (Phase 3C) |
| **Mojo** | `clients/client.mojo` | High-Performance AI Hardware | 🔮 Planned (Phase 3C) |
| **Elixir** | `clients/client.exs` | Concurrent Actor Model (BEAM) | 🔮 Planned (Phase 3D) |
| **Haskell** | `clients/Client.hs` | Purely Functional Programming | 🔮 Planned (Phase 3D) |
| **PHP** | `clients/client.php` | Server-Side Web Infrastructure | 🔮 Planned (Phase 3E) |
| **Lobster** | `clients/client.lobster` | Game Engines & Flow Typing | 🔮 Planned (Phase 3E) |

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
- **Phase 4 (Milestones 25–28):** Mainframe & legacy interoperability with Thread 18.
- **Phase 5 (Milestones 29–32):** Knowledge extensions: Document Ingestion, Vector DB (Postgres/Qdrant), RAG, and MCP Server.
