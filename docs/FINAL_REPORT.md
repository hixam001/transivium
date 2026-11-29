---
id: "doc-final-report"
type: "reference"
status: "active"
created: "2026-11-29"
updated: "2026-11-29"
confidence: "high"
source: "implementation-and-executed-checks"
tags: ["transivium", "report"]
---

# Transivium Final Project Report

**Finite Automata & Transducer Simulation Studio** · Version 1.0.0 · 29 November 2026

## Abstract

Transivium is a local browser studio for a Theory of Automata course. It lets learners construct a machine, see how it processes input and inspect the derivation of an equivalent machine or regular expression. The project delivers five machine kinds, seven conversion and minimization operations, and exact language comparison with shortest distinguishing inputs. Its main result is a regular-expression export whose serialized text is independently reconstructed and checked against the source DFA. The MIT-licensed software release and automated acceptance checks are complete. Partner interoperability, a five-learner study and independent human review remain open evaluations. [Source release](https://github.com/hixam001/transivium/releases/tag/v1.0.0)

## 1. Problem and delivered scope

Worked automata exercises often require learners to track several active states, distinguish an ε transition from an input symbol, or justify that two graphs recognize the same language. Transivium connects the editable machine, execution trace and exact equivalence result in one workspace. The table and diagram represent the same machine, so learners can change a transition and inspect its effect on the next run.

| Scope | Delivery |
|---|---|
| P0 · FR-01–18 | Graph and table editing, validation, DFA/NFA/ε-NFA/Mealy/Moore simulation, step playback, seven exactly verified operations, comparison with shortest witness, and verified regex export. |
| P1 · FR-19–20 | Versioned machine JSON import/export with validated preview and layout, plus replay of the 20 latest completed simulations in the session. |
| P2 · FR-21–22 | Named browser projects, practice library, layout presets, undo/redo, and SVG/PNG diagram export. |
| NFR-01–07 | Evaluated through correctness, responsiveness, boundary safety, accessibility, reliability, reproducible maintenance and resource-limit checks. |

The application is designed for a local classroom run. The project scope excludes accounts, a cloud database and public hosting. The requirements and test cases retain their original FR/NFR/TC identifiers. [Requirements](01_SRD.md) · [Test plan](07_TEST_PLAN.md)

## 2. Architecture and data flow

```mermaid
flowchart LR
    User[Student or instructor] --> Editor[React editor, table and diagram]
    Editor <-->|JSON over loopback| API[FastAPI and Pydantic]
    API --> Engine[Automata and transducer algorithms]
    Engine --> Verify[Exact product checks]
    Engine --> Regex[Independent regex reconstruction]
    Regex --> Verify
    Editor --> Local[Browser projects and downloads]
```

React, TypeScript, Vite and React Flow provide the browser workspace. FastAPI and Pydantic validate request shape and return structured results. The Python engine checks formal constraints and computes traces, conversions and comparisons. The frontend plays returned traces locally. Formal edits invalidate the displayed result, and revision checks discard late responses. A converted machine replaces the working draft only on confirmed adoption.

The API is stateless. Named projects use browser storage. Machine JSON can carry layout coordinates separately from the formal model. The API applies caps to requests, generated automata, derivations, regex work and responses. A computation that exceeds a cap or the shared operation deadline returns an explicit error and leaves the draft available. [Architecture](02_SAD.md) · [API and limits](04_API_CONTRACT.md)

## 3. Algorithms and correctness

| Operation | Derivation |
|---|---|
| ε-NFA → NFA | Use ε closures before and after symbol transitions and propagate accepting status through the initial closure of each state. |
| NFA → DFA | Explore reachable subsets, including the empty sink if reachable. |
| ε-NFA → DFA | Use the ε closure of the start state, then apply closure after each subset move. |
| DFA minimization | Remove unreachable states, refine partitions and number the quotient by sorted-symbol breadth-first traversal. |
| DFA → regular expression | Minimize, eliminate GNFA states, simplify and serialize the resulting expression. |
| Mealy → Moore | Split reachable states by incoming output and introduce a synthetic start state. |
| Moore → Mealy | Emit the destination state's output on each edge. |

**Acceptor equality.** Exact comparison requires identical declared alphabets. The engine compares complete DFA representations by traversing reachable pairs in breadth-first order. A pair with different acceptance produces a shortest distinguishing string. A difference at the start produces ε. If traversal exhausts the reachable product without a difference, both machines agree on every string over the alphabet.

**Regex equality.** A separate parser reads the emitted formal-v1 text. Thompson construction produces an ε-NFA, which is determinized and checked against the source by exact product search. The export contains the expression, the full alphabet and the canonical minimal DFA reference. The minimal complete DFA is unique up to state renaming over that alphabet. Original redundant states and diagram coordinates are outside the language guarantee.

**Transducer equality.** The checker visits reachable pairs and compares the output produced for each input symbol. Mealy emits the edge output and Moore emits the destination state output. A Moore machine's initial output is displayed separately. The verified property is equality of the streams emitted after input for every finite string. [Formal specification](05_ALGORITHMS.md)

## 4. Worked results

| Exercise | Observed result |
|---|---|
| D01 · Ends in 01 | `101` accepts. `10` and ε reject. The demo exported `1*00*1((0\|11*0)0*1)*` over `{0,1}` with a three-state canonical DFA. |
| D01 versus D02 · Redundant DFA | Exact comparison reports equal languages, even though D02 has five source states. |
| D01 versus D04 · Empty language | The shortest witness is `01`. Replaying it shows left acceptance and right rejection. |
| D03 · All binary strings versus D04 | The shortest witness is ε because the start states differ in accepting status. |
| M01 · Bit inverter | `0101` produces `1010`. The verified Moore conversion produces `01010`, including the initial `0`, and its normalized output remains `1010`. |

The [User Guide](USER_GUIDE.md) gives the full transition table, browser steps and downloadable outputs for a classroom demonstration.

## 5. Verification

The completion check on 29 November 2026 used Linux x86_64, Python 3.14.10, Node 26.13.1, npm 12.2.3 and Chromium 159.0.8154.6. The application source at `775dfa5` matches the `v1.0.0` tag at `e107d41`. This rerun used the installed pinned dependencies. The release handoff records the earlier fresh install and hosted checks. [Hosted release verification](https://github.com/hixam001/transivium/actions/runs/45367093559)

| Check | Command | Result |
|---|---|---|
| Python engine and HTTP API | `python -m pytest -q` from `backend/` in the project venv | 171 passed |
| Frontend components and production build | `npm run lint`, `npm test`, `npm run build` from `frontend/` | 17 component tests, lint and build passed |
| Live Chromium workflows | `CI=1 npm run test:e2e` from `frontend/` | 35 passed with fresh services |
| Repository scripts and generated contracts | `python3 -m unittest discover -s scripts -p 'test_*.py' -q` and `backend/.venv/bin/python scripts/contracts.py check` | 9 passed, machine and OpenAPI schemas current |
| Python lint and formatting | `backend/.venv/bin/ruff check backend scripts` and `backend/.venv/bin/ruff format --check backend scripts` | Passed |
| Live HTTP demo | `python3 scripts/demo.py` with API running on port 8000 | 12 simulations, seven certified operations and three comparisons passed |

The live Chromium suite covers editing, saves, import/export, keyboard workflows, stale response handling and failure recovery. A separate browser walkthrough on the production build passed the guide's manual D01 construction, verified JSON download, comparison and Mealy/Moore conversion. The backend and frontend checks retained the upstream TestClient deprecation and bundler directive warnings.

The earlier warmed loopback benchmarks recorded an API p95 below 5 ms across the measured workloads and a browser p95 below 85 ms for the measured simulation and regex export. The full case matrix and benchmark artifacts are linked in [Executed Test Evidence](TEST_EVIDENCE.md).

## 6. Limitations and conclusion

| Evaluation | Status | Evidence needed |
|---|---|---|
| TC-35 · External regex exchange | **NOT RUN** | Reconstruct the expression in an independent simulator with the same alphabet, minimize and check its result against D01. |
| TC-39 · Learner study | **NOT RUN** | Five volunteers attempt the DFA workflow. The target is four unassisted completions. |
| Independent human review | **NOT RUN** | A human reviewer checks worked derivations and the exact-verification and failure paths against the release. |

The implemented local studio meets the documented software scope. Exact verification applies to each completed conversion, and intermediate or resource limits can stop valid large inputs. The browser and accessibility evidence covers the executed Linux/Chromium workflows. The release still needs the three external evaluations for a broader conclusion about interoperability, student outcomes and independent review. [Evaluation procedures](RELEASE_VALIDATION.md)

## Related project notes

- [[memory/Issues/TRN-29]]
- [[memory/Handoffs/Release]]
- [[docs/TEST_EVIDENCE]]
