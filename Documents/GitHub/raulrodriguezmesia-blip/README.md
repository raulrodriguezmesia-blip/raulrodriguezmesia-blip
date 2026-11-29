# Governance for Agentic Systems

> **Agents don't need more intelligence. They need verifiable governance.**

## Why This Matters

Modern AI systems can reason, plan, and act.

What they still lack is verifiable governance.

How do we prove a decision was authorized?
How do we audit an action?
How do we govern shared memory?
How do we enforce constitutional rules?
How do we evaluate autonomous behavior?

This portfolio explores practical answers to those questions.

## Thesis

As autonomous agents become more capable, the challenge shifts from intelligence to governance.

This portfolio explores five complementary layers of agentic governance:

- **Decision Governance** — [GhostProof](https://github.com/raulrodriguezmesia-blip/ghostproof-runtime-poc)
- **Action Governance** — [Runtime Sentinel](https://github.com/raulrodriguezmesia-blip/runtime-sentinel)
- **Memory Governance** — [Mnemosyne](https://github.com/raulrodriguezmesia-blip/mnemosyne)
- **Constitutional Governance** — [Aegis](https://github.com/raulrodriguezmesia-blip/aegis-governance)
- **Agent Evaluation** — [EROS AI](https://github.com/raulrodriguezmesia-blip/eros-ai)

Each project validates a different part of that stack through executable systems, measurable outcomes, and auditable evidence.

## The Stack

| Layer | Project | Role | Key Validation |
|-------|---------|------|----------------|
| **Decision** | [GhostProof](https://github.com/raulrodriguezmesia-blip/ghostproof-runtime-poc) | Policy engine (ns-latency, C, SQLite evidence) | 9/9 scenarios, p99=500ns, QNX-ready |
| **Action** | [Runtime Sentinel](https://github.com/raulrodriguezmesia-blip/runtime-sentinel) | Action governance & monitoring | Validated |
| **Memory** | [Mnemosyne](https://github.com/raulrodriguezmesia-blip/mnemosyne) | Memory governance with evidence | Validated |
| **Governance** | [Aegis](https://github.com/raulrodriguezmesia-blip/aegis-governance) | Constitutional governance runtime | MVP validated |
| **Evaluation** | [EROS AI](https://github.com/raulrodriguezmesia-blip/eros-ai) | Agent orchestration & evaluation | #BuildHybridAI 2026 submitted |

---

## Architecture

```mermaid
flowchart TB
    subgraph DECISION["🧠 Decision Governance"]
        GP[GhostProof<br/>Policy Engine<br/>C + SQLite<br/>p99=500ns]
        GP_IN[Actor + Action + Resource + Context]
        GP_OUT[ALLOW / DENY<br/>+ Evidence Record]
        GP_IN --> GP --> GP_OUT
    end

    subgraph ACTION["🛡️ Action Governance"]
        RS[Runtime Sentinel<br/>Action Monitoring<br/>Evidence Collection]
        RS_IN[Agent Actions]
        RS_OUT[Audited Actions<br/>+ Evidence]
        RS_IN --> RS --> RS_OUT
    end

    subgraph MEMORY["🧩 Memory Governance"]
        MN[Mnemosyne<br/>Memory + Evidence<br/>Verifiable Trails]
        MN_IN[Agent Memories]
        MN_OUT[Governed Memories<br/>+ Provenance]
        MN_IN --> MN --> MN_OUT
    end

    subgraph GOVERNANCE["📜 Constitutional Governance"]
        AG[Aegis<br/>Constitutional Runtime<br/>MVP Validated]
        AG_IN[Constitutional Rules]
        AG_OUT[Enforced Policies<br/>+ Compliance Ledger]
        AG_IN --> AG --> AG_OUT
    end

    subgraph EVALUATION["🎯 Agent Evaluation"]
        ER[EROS AI<br/>Orchestration & Evaluation<br/>#BuildHybridAI 2026]
        ER_IN[Agent Configs + Scenarios]
        ER_OUT[Benchmarks + Reports<br/>+ Confidence Gates]
        ER_IN --> ER --> ER_OUT
    end

    GP_OUT -.->|Evidence| RS
    RS_OUT -.->|Evidence| MN
    MN_OUT -.->|Provenance| AG
    AG_OUT -.->|Compliance| ER

    classDef decision fill:#1e3a5f,stroke:#3b82f6,stroke-width:2px,color:#fff
    classDef action fill:#1e5f3a,stroke:#22c55e,stroke-width:2px,color:#fff
    classDef memory fill:#5f4a1e,stroke:#f59e0b,stroke-width:2px,color:#fff
    classDef governance fill:#5f1e3a,stroke:#ef4444,stroke-width:2px,color:#fff
    classDef evaluation fill:#4a1e5f,stroke:#a855f7,stroke-width:2px,color:#fff

    class GP,GP_IN,GP_OUT decision
    class RS,RS_IN,RS_OUT action
    class MN,MN_IN,MN_OUT memory
    class AG,AG_IN,AG_OUT governance
    class ER,ER_IN,ER_OUT evaluation
```

---

*Built by [Raúl Rodríguez Mesía](https://github.com/raulrodriguezmesia-blip) — Agent Governance Engineer*