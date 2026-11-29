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

## Launch locally

Transivium runs as two local processes. The Python API listens on `127.0.0.1:8000`. The Vite frontend listens on `127.0.0.1:5173` and sends API requests to port `8000`. Keep both terminals open while you use the app.

### 1. Open the project and check prerequisites

Open your checkout in VS Code or extract the source archive linked above. Open two terminals in the project root, the folder containing `README.md`, `backend/` and `frontend/`.

Use Python **3.14.10** with `pip` and `venv`, Node.js **26.13.1** with npm **12.2.3**, and a browser. These are the tested toolchain versions. Confirm them with the following commands. On Windows, use `py -3.14 --version` in place of `python3 --version`.

```bash
python3 --version
node --version
npm --version
```

The first install pulls dependencies from package registries. The application itself runs locally and needs no account, API key or database.

### 2. Start the backend in terminal 1

On Linux or macOS, create a virtual environment and use its Python executable to install dependencies and start the API. These commands work in Fish, Bash and Zsh.

```bash
cd backend
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

On Windows PowerShell, use the virtual environment's Python executable directly.

```powershell
cd backend
py -3.14 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

When Uvicorn reports that it is running, open the [API health check](http://127.0.0.1:8000/api/v1/health). It should return `{"status":"ok","apiVersion":"v1"}`.

### 3. Start the frontend in terminal 2

From the project root in the second terminal, install the frontend dependencies from the lockfile and launch Vite.

```bash
cd frontend
npm ci
npm run dev
```

These commands also work in PowerShell. If PowerShell blocks `npm.ps1`, run `npm.cmd ci` and `npm.cmd run dev`.

### 4. Open and try the app

1. Open [Transivium in your browser](http://127.0.0.1:5173). The workspace opens with the **Ends in 01** example.
2. Click **Validate machine** and wait for **All formal checks passed.**
3. Under **Simulate input**, enter `101` and click **Run input**. Advance to step 3 to see **Accepted**.

For more examples, see the [User Guide](docs/USER_GUIDE.md).

### 5. Stop and restart

Press `Ctrl+C` in each terminal to stop the servers. Restart with the installed dependencies.

- In `backend/` on Linux or macOS, run `.venv/bin/python -m uvicorn app.main:app --host 127.0.0.1 --port 8000`. In PowerShell, rerun the last line of the Windows block above.
- In `frontend/`, run `npm run dev` again.

Rerun the installation commands when the dependency files change.

### Troubleshooting

| Symptom | What to check |
|---|---|
| `python3`, `py`, `node` or `npm` is unavailable | Install the corresponding runtime and reopen the terminal. Check the versions before continuing. |
| Fish reports `'case' builtin not inside of switch block`, or pip reports `externally-managed-environment` | From `backend/`, run the install and launch commands in step 2 with `.venv/bin/python`. If that executable is missing, create the environment from `backend/` first. |
| `No module named uvicorn` or `Could not import module "app.main"` | Run the pinned install and launch commands from `backend/` with the virtual environment's Python. |
| `npm ci` cannot find `package.json` or the lockfile | Run it from `frontend/` in the complete checkout or extracted source archive. |
| Port `8000` or `5173` is already in use | Stop the process using that port, then retry. Vite's API proxy expects port `8000`. |
| The page opens, but validation or simulation cannot connect | Check the API health URL and the backend terminal. Keep the backend running while using the frontend at `127.0.0.1:5173`. |

For development checks, browser tests and additional configuration, see the [Setup Guide](docs/SETUP_GUIDE.md).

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
