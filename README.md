---
id: "doc-readme"
type: "reference"
status: "active"
created: "2026-11-24"
updated: "2026-12-03"
confidence: "high"
source: "repository-documentation-and-user-task"
tags: ["transivium", "documentation"]
---

# Transivium

**Finite Automata & Transducer Simulation Studio** — *Construct. Convert. Simulate. Verify.*

> **v1.0.0** · MIT License · [Download the v1.0.0 release](https://github.com/hixam001/transivium/releases/tag/v1.0.0)

Transivium is an interactive Theory of Automata studio for constructing, validating, simulating, converting, and comparing **DFA**, **NFA**, **ε-NFA**, **Mealy**, and **Moore** machines. Its flagship capability is **DFA-to-regular-expression export** backed by an independent parser, Thompson construction, and exact product-search equivalence verification.

---

## Key capabilities

- **Synchronized graph & table editor**: Build and edit machines on an interactive React Flow canvas or in a keyboard-accessible transition table with field-level formal validation, 30-step undo/redo, grid/row/circle layout presets, and SVG/PNG diagram export.
- **Step-by-step simulation**: Replay immutable traces (`initial + n` steps) with live state/edge highlighting, ε-closure inspection, and separate initial vs. normalized post-input outputs for Moore machines.
- **Seven verified conversions**:
  - `ε-NFA → NFA` · `NFA → DFA` · `ε-NFA → DFA`
  - `DFA minimization` (canonical sorted-symbol BFS numbering)
  - `Mealy → Moore` · `Moore → Mealy`
  - `DFA → formal regex` (`formal-v1` with GNFA elimination steps and exact verification)
- **Exact language comparison**: Two-sided comparison workspace that certifies exact language equality over a shared alphabet or produces a **shortest distinguishing witness** (including `ε`) ready to replay on both machines.
- **Projects, history & reuse**: Versioned machine JSON import/export with validated preview, replayable 20-run session history, browser-persisted project library (up to 12 projects), and built-in practice examples.

---

## Launch locally

Transivium runs locally as two processes with no account, API key, or database required:

- **Backend API (FastAPI)**: `http://127.0.0.1:8000`
- **Frontend UI (Vite)**: `http://127.0.0.1:5173` (proxies `/api` requests to port `8000`)

### 1. Get the repository and check prerequisites

Clone the repository or extract the [v1.0.0 source release](https://github.com/hixam001/transivium/releases/tag/v1.0.0), then open two terminals in the project root (containing `backend/` and `frontend/`):

```bash
git clone https://github.com/hixam001/transivium.git
cd transivium
```

Tested on **Python 3.14.10**, **Node.js 26.13.1**, and **npm 12.2.3** (compatible with Python ≥ 3.12 and Node.js ≥ 22.12):

```bash
python3 --version   # On Windows PowerShell: python --version
node --version
npm --version
```

### 2. Start the backend in terminal 1

Using the virtual environment's Python executable directly works across Bash, Zsh, Fish, and PowerShell without shell-activation issues.

**Linux / macOS:**

```bash
cd backend
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

**Windows PowerShell:**

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

Confirm the API is ready by opening [`http://127.0.0.1:8000/api/v1/health`](http://127.0.0.1:8000/api/v1/health) — it should return `{"status":"ok","apiVersion":"v1"}`.

### 3. Start the frontend in terminal 2

From the project root in the second terminal, install dependencies from the lockfile and launch Vite:

```bash
cd frontend
npm ci
npm run dev
```

*(If PowerShell blocks `npm.ps1`, run `npm.cmd ci` and `npm.cmd run dev`.)*

### 4. Open and try the app

1. Open [`http://127.0.0.1:5173`](http://127.0.0.1:5173). The workspace opens with the **Ends in 01** DFA example.
2. Click **Validate machine** and confirm **All formal checks passed.**
3. Under **Simulate input**, enter `101`, click **Run input**, and advance to step 3 to observe **Accepted**.
4. Under **Convert & verify**, select **DFA → regular expression** and click **Convert machine** to inspect GNFA elimination steps and the independently verified expression.

For guided walkthroughs of all five machine types, language comparison, and transducer conversions, see the [User Guide](docs/USER_GUIDE.md).

### 5. Stop and restart

Press `Ctrl+C` in both terminals to stop the servers. On subsequent runs (when dependencies have not changed), skip installation:

- **Backend (`backend/`)**: `.venv/bin/python -m uvicorn app.main:app --host 127.0.0.1 --port 8000` (or `.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000` on Windows)
- **Frontend (`frontend/`)**: `npm run dev`

### Troubleshooting

| Symptom | Resolution |
|---|---|
| `python3`, `python`, `node`, or `npm` not found | Install the required runtime and reopen your terminal. |
| Fish `'case' builtin` error or `externally-managed-environment` | Run `pip` and `uvicorn` via `.venv/bin/python` from `backend/` instead of activating the venv. |
| `No module named uvicorn` or `Could not import module "app.main"` | Ensure commands run from `backend/` using the virtual environment's Python executable. |
| `npm ci` cannot find `package.json` | Run `npm ci` inside `frontend/` from a complete checkout or extracted source archive. |
| Port `8000` or `5173` already in use | Free the conflicting port and retry; the Vite proxy expects the API on `127.0.0.1:8000`. |
| UI loads, but validation or simulation fails | Verify [`http://127.0.0.1:8000/api/v1/health`](http://127.0.0.1:8000/api/v1/health) and keep the backend terminal running. |

---

## Architecture & tech stack

Transivium separates its pure formal automata engine from HTTP request/response handling and browser visualization:

| Layer | Technologies |
|---|---|
| **Frontend** | React 19, TypeScript, Vite, React Flow (`@xyflow/react`), Lucide icons |
| **Backend** | Python, FastAPI, Pydantic v2, Uvicorn |
| **Contracts & QA** | Generated OpenAPI & JSON Schema (`contracts/`), pytest, Vitest, Playwright, axe-core, Ruff, ESLint |

### Backend API endpoints (`/api/v1`)

| Method & Path | Purpose |
|---|---|
| `GET /api/v1/health` | Readiness check (`{"status":"ok","apiVersion":"v1"}`) |
| `POST /api/v1/validate` | Structural and formal machine validation |
| `POST /api/v1/simulate` | Complete execution trace for DFA, NFA, ε-NFA, Mealy, or Moore |
| `POST /api/v1/convert` | Certified conversion, minimization, or verified DFA-to-regex export |
| `POST /api/v1/equivalence` | Exact acceptor language comparison with shortest witness |

Cooperative safety caps bound local computation (up to 256 states, 16 alphabet symbols, 16,384 transitions, 512 input tokens, and a 5-second shared generation/verification deadline). See the [API Contract](docs/04_API_CONTRACT.md) for schemas and error codes.

---

## Testing & verification

Run the automated suites from their respective directories (see [Setup Guide](docs/SETUP_GUIDE.md) and [Test Evidence](docs/TEST_EVIDENCE.md) for full environment details):

```bash
# Backend unit & API tests (from backend/)
.venv/bin/python -m pytest -q

# Frontend lint, component tests & production build (from frontend/)
npm run lint
npm test
npm run build

# End-to-end Playwright browser tests (from frontend/, after `npx playwright install chromium --no-shell`)
npm run test:e2e

# Root lint, format, contract drift & repository checks (from repo root)
backend/.venv/bin/ruff check backend scripts
backend/.venv/bin/ruff format --check backend scripts
backend/.venv/bin/python scripts/contracts.py check
python3 scripts/memory.py check
python3 -m unittest discover -s scripts -p 'test_*.py' -v

# Reproducible HTTP demo across all 5 machine kinds & 7 operations (with backend running on :8000)
python3 scripts/demo.py
```

---

## Repository structure

```text
transivium/
├── backend/       # FastAPI boundary, Pydantic schemas, pure automata engine, pytest suite
├── frontend/      # React/TypeScript workspace, React Flow diagram, Vitest & Playwright suites
├── contracts/     # Formal-v1 spec, generated machine/OpenAPI JSON schemas, 10 reference fixtures
├── docs/          # PRD, SRD, SAD, API & algorithm specs, guides, test evidence, final report
├── scripts/       # Contract drift, HTTP demo, benchmarks, and vault validation utilities
├── memory/        # Structured requirements, issues, decisions, handoffs, and session notes
├── CHANGELOG.md   # Release history
└── LICENSE        # MIT License
```

---

## Correctness guarantees & scope

- **Exact certification**: A verified regex export is guaranteed to denote the exact same language as the source DFA over its declared alphabet, verified by independent parsing, Thompson reconstruction, determinization, and breadth-first product equivalence.
- **Canonical minimal DFA**: Over a fixed alphabet, the exported minimal complete DFA is unique up to state renaming. Arbitrary state names, unreachable states, redundant states, and visual diagram coordinates are not recovered from a regex string alone.
- **Local classroom scope**: Transivium is built for local execution with browser-only project storage; user accounts, cloud databases, and public hosting are intentionally out of scope. External partner-simulator interoperability (`TC-35`) and formal learner studies (`TC-39`) are tracked separately in [External Validation](docs/RELEASE_VALIDATION.md).

---

## Documentation index

| Document | Purpose |
|---|---|
| [User Guide](docs/USER_GUIDE.md) | Classroom walkthroughs for building, comparing, and exporting machines |
| [Setup Guide](docs/SETUP_GUIDE.md) | Detailed local installation, environment variables, and verification steps |
| [Final Project Report](docs/FINAL_REPORT.md) | Delivered scope, architecture, worked examples, and verified results |
| [PRD](docs/00_PRD.md) · [SRD](docs/01_SRD.md) | Product goals, personas, and formal functional/nonfunctional baseline |
| [SAD](docs/02_SAD.md) · [App Flow](docs/APP_FLOW.md) | System architecture, ADRs, UI screens, and state recovery |
| [Data Model](docs/03_DATA_MODEL.md) · [API Contract](docs/04_API_CONTRACT.md) | Versioned schemas, routes, error envelopes, and resource bounds |
| [Algorithm Specification](docs/05_ALGORITHMS.md) | Formal conversion semantics, `formal-v1` regex grammar, and verification |
| [Project Plan](docs/06_PROJECT_PLAN.md) · [Test Plan](docs/07_TEST_PLAN.md) | Work breakdown, milestones, and test case specifications (`TC-01`–`TC-39`) |
| [Test Evidence](docs/TEST_EVIDENCE.md) · [Quality Review](docs/QUALITY_REVIEW.md) | Executed test results, benchmarks, and audit summary |
| [External Validation](docs/RELEASE_VALIDATION.md) · [Maintainer Guide](docs/ADMIN_GUIDE.md) | Partner validation protocol and local operator guide |
| [Changelog](CHANGELOG.md) | Version history and released features |

---

## License

Released under the [MIT License](LICENSE).

## Memory links

- [[memory/Home]]
- [[memory/References/Documentation-Review]]
