---
id: "doc-readme"
type: "reference"
status: "active"
created: "2026-11-24"
updated: "2026-11-29"
confidence: "high"
source: "documentation-baseline-v0.1"
tags: ["transivium", "documentation"]
---

# Transivium

**Finite Automata & Transducer Simulation Studio**\
Construct. Convert. Simulate. Verify.

> **v1.0.0** includes all five machine kinds, seven operations, exact comparison and verified regex export. Download the [GitHub release](https://github.com/hixam001/transivium/releases/tag/v1.0.0) and run it locally.

Transivium is an interactive Theory of Automata university project for constructing, simulating and converting DFA, NFA, ε-NFA, Mealy and Moore machines. Its signature feature is DFA-to-regular-expression export with exact language-equivalence verification and an exchange format for an independent simulator.

## Project memory and implementation backlog
Open this repository folder as an Obsidian vault and start at [[memory/Home]]. See [[memory/Issues/Backlog]] for Jira-style stories and CSV import guidance, [[memory/Requirements/Index]] for requirement traceability, and [[memory/Handoffs/Current]] for the next task. Follow [AGENTS.md](AGENTS.md) for the memory-first workflow. Validate with `python3 scripts/memory.py refresh` then `python3 scripts/memory.py check`.

## Feature scope
- Visual graph and transition-table editor; formal validation.
- Step-by-step simulations for all five machine kinds.
- ε-NFA → NFA, NFA → DFA, ε-NFA → DFA, DFA minimization, Mealy ↔ Moore.
- DFA → formal regex with independent reconstruction and exact equivalence check.
- Acceptor equivalence and shortest distinguishing string.
- Verified regex copy/download with declared alphabet and canonical minimal DFA.
- Versioned machine JSON, session run history, and named projects saved in the browser.
- Practice examples, layout presets, undo/redo, and SVG/PNG diagram downloads.

## Implementation stack
React + TypeScript + Vite + React Flow; Python + FastAPI + Pydantic; pytest and frontend test tooling. Local stateless backend, no accounts or database. Dependencies are pinned in requirements.txt and package-lock.json; tested runtimes are Python 3.14.10 and Node 26.13.1. See the setup guide for checks and browser installation.

## Quick start
See [Setup Guide](docs/SETUP_GUIDE.md). Install `backend/requirements.txt` in a virtual environment and run `python -m uvicorn app.main:app --host 127.0.0.1 --port 8000` from `backend/`. In a second terminal run `npm ci` and `npm run dev` from `frontend/`. Open http://127.0.0.1:5173. Tests: backend `python -m pytest`; frontend `npm run lint`, `npm test`, `npm run build`.

## Documentation index
| Document | Purpose |
|---|---|
| [PRD](docs/00_PRD.md) | Product scope, personas, metrics, acceptance criteria |
| [SRS / SRD](docs/01_SRD.md) | Concise engineering requirements baseline |
| [SAD](docs/02_SAD.md) | Architecture, responsibilities, decisions and risks |
| [Data Model](docs/03_DATA_MODEL.md) | Versioned machine, trace and result schemas |
| [API Contract](docs/04_API_CONTRACT.md) | Endpoints, errors and limits |
| [Algorithm Specification](docs/05_ALGORITHMS.md) | Formal methods, regex exchange grammar, verification |
| [Project Plan](docs/06_PROJECT_PLAN.md) | Scope, milestones, Jira-style work breakdown and budget |
| [Test Plan](docs/07_TEST_PLAN.md) | Test cases and release gates |
| [Quality review](docs/QUALITY_REVIEW.md) | Audit scope, changes and verification |
| [External validation](docs/RELEASE_VALIDATION.md) | Partner test and human review procedures |
| [Application Flow](docs/APP_FLOW.md) | Navigation, screens, state and recovery |
| [Setup Guide](docs/SETUP_GUIDE.md) | Verified local installation and configuration |
| [User Guide](docs/USER_GUIDE.md) | Local setup and classroom walkthroughs for building, exporting and comparing machines |
| [Final Project Report](docs/FINAL_REPORT.md) | Delivered scope, architecture, worked examples and verified results |
| [Maintainer Guide](docs/ADMIN_GUIDE.md) | Local operator responsibilities and troubleshooting |
| [Changelog](CHANGELOG.md) | Released features and version history |
| [Contributing](CONTRIBUTING.md) | Development and review workflow |

## Correctness promise and limitation
A verified regex denotes exactly the language of the input DFA over its declared alphabet. The external simulator's minimal complete DFA over the same alphabet is unique up to renaming, assuming correct reconstruction. Arbitrary state labels, unreachable states, redundant states and layouts cannot be recovered from a regex alone. See the algorithm specification for the exchange contract.

## Contributing
Follow [CONTRIBUTING.md](CONTRIBUTING.md). Review PRD/SRD and ADRs before implementation, keep formal model and API consistent, and attach reproducible tests. Do not claim passing tests without evidence. Transivium is licensed under the [MIT License](LICENSE). Use the configured Git author without adding contributor attribution.

## Memory links

- [[memory/Home]]
- [[memory/References/Documentation-Review]]
