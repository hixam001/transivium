---
id: "project"
type: "project"
status: "active"
created: "2026-11-24"
updated: "2026-12-03"
confidence: "high"
source: "repository-documentation-and-user-task"
tags: ["transivium", "project"]
goal: "Verified educational automata workflows"
current_state: "Transivium v1.0.0 is published on GitHub Releases under the MIT License. All documented P0, P1 and P2 software features are implemented and verified."
next_actions: []
---

# Project state

## Context

Transivium is a university finite automata/transducer studio. P0 covers all five machine kinds, seven conversion/minimization operations, exact language equivalence with shortest witness, and independently verified DFA-to-regex export. P1 import/export and history and P2 browser projects, library and advanced editing are implemented.

## Current state

The repository began with specifications only. The MIT-licensed v1.0.0 source release contains all documented software features. TRN-29 reran automated acceptance on the release's application source and delivered the classroom [[docs/USER_GUIDE]] and [[docs/FINAL_REPORT]]. Release verification and external evidence status are in [[memory/Handoffs/Release]]. The original 53 person-days estimate remains a planning value.

## Durable decisions

- [[memory/Decisions/Working-Agreement]] — memory first, pre-implementation handoff, main commits/pushes, no added contributor.
- [[memory/Decisions/Formal-Conventions]] — exact formal language/output conventions.
- [[memory/Decisions/Open-Decisions]] — adopted implementation decisions and outstanding partner and human-review dependencies.

## Next actions

The documented software backlog is complete. Use [[docs/RELEASE_VALIDATION]] if an independent simulator, five volunteers or a human reviewer becomes available. Follow [[memory/Handoffs/Current]] when selecting new work.

## Evidence and limitations

Documentation checks are separate from application tests. Full TC-01–39 workflow completion is tracked in the test plan and individual issues; unit checks alone do not establish full-case acceptance. External simulator exchange is untested. No user accounts, cloud DB, deployment or public regex-to-DFA studio are in scope. Proposed numerical limits need runtime testing and profiling.

## Links

- [[memory/Home]]
- [[memory/Handoffs/Current]]
- [[memory/References/Documentation-Review]]
- [[docs/00_PRD]]
- [[docs/02_SAD]]

## Implementation progress

- [[memory/Issues/TRN-01]]: Formal contracts and ten reference fixtures implemented; architecture selected for local implementation, with partner agreement explicitly pending. Next: [[memory/Issues/TRN-02]].

- [[memory/Issues/TRN-02]]: Runnable React/Vite and FastAPI scaffold implemented with exact package pins and lockfile, local proxy and health endpoint. Next: [[memory/Issues/TRN-03]].

- [[memory/Issues/TRN-03]]: Strict schemas, all-five-kind semantic validation, input guards, shared budgets and bounded HTTP/error boundary implemented. Generated machine JSON Schema added. Next: [[memory/Issues/TRN-04]].

- [[memory/Issues/TRN-04]]: Responsive five-kind graph/table editor implemented with state/edge editing, safe deletion/replacement, sample machines, keyboard forms and revision-aware validation. Product/design context recorded from the supplied brief. Next: [[memory/Issues/TRN-05]].

- [[memory/Issues/TRN-05]]: DFA/NFA/epsilon-NFA simulation and POST /simulate implemented with immutable initial-plus-n traces, closure edges and bounded response construction. Next: [[memory/Issues/TRN-06]].

- [[memory/Issues/TRN-06]]: Acceptor playback implemented with initial/next/back/reset/play/pause controls, state/edge highlights, trace navigation, explicit empty input and safe error/stale handling. Next: [[memory/Issues/TRN-07]].

- [[memory/Issues/TRN-07]]: Epsilon removal and reachable subset construction implemented with final propagation, empty sinks, deterministic derivations and exact product certification. Shared checker brought forward to satisfy certification dependency. Next: [[memory/Issues/TRN-08]].

- [[memory/Issues/TRN-08]]: DFA minimization and canonical BFS numbering implemented with unreachable removal, partition traces and exact language certification. Next: [[memory/Issues/TRN-09]].

- [[memory/Issues/TRN-09]]: Public exact equivalence endpoint implemented with same-alphabet validation, sorted shortest witnesses, epsilon-vs-null semantics and explicit resource failures. Next: [[memory/Issues/TRN-10]].

- [[memory/Issues/TRN-10]]: Bounded formal regex AST, sound simplifier, precedence-aware deterministic serialization and GNFA elimination traces implemented. No regex export is certified or exposed yet. Next: [[memory/Issues/TRN-11]].

- [[memory/Issues/TRN-11]]: Independent iterative formal-v1 parser and Thompson constructor implemented; DFA-to-regex API now emits artifacts only after exact reconstruction and canonical-reference checks. Next: [[memory/Issues/TRN-12]].

- [[memory/Issues/TRN-12]]: Conversion/results and educational derivations implemented with confirmed adoption, independently verified regex copy/JSON download, canonical reference diagrams, and a two-sided editable comparison workspace with witness replay. Navigation protects unsaved comparison edits. Next: [[memory/Issues/TRN-13]].

- [[memory/Issues/TRN-13]]: Mealy/Moore simulation and playback implemented with full/prefix outputs, separate initial Moore output, normalized post-input streams and no acceptance label for transducers. Next: [[memory/Issues/TRN-14]].

- [[memory/Issues/TRN-14]]: Both transducer conversions implemented and integrated, with reachable incoming-output splitting, synthetic initial Moore output, destination-state Mealy outputs and exact normalized-output certification. Next: [[memory/Issues/TRN-20]].

- [[memory/Issues/TRN-20]]: Cross-operation correctness gate implemented and documented; all seven API operations return valid exactly certified results, and interrupted verification returns no artifact. Next: [[memory/Issues/TRN-21]].

- [[memory/Issues/TRN-21]]: Lazy graph/comparison loading and reproducible API/browser responsiveness benchmarks implemented. Recorded reference workloads meet the proposed 2 s p95 target. Next: [[memory/Issues/TRN-22]].

- [[memory/Issues/TRN-22]]: Local API boundary safety hardened: typed response-overflow errors, malformed UTF-8 handling, uniform CORS failures and generated request IDs. Browser labels remain literal text. Next: [[memory/Issues/TRN-23]].

- [[memory/Issues/TRN-23]]: Keyboard/table accessibility improved with skip navigation, named landmarks/graph regions, state descriptions, stronger focus/contrast and natural alphabet-field editing. Next: [[memory/Issues/TRN-24]].

- [[memory/Issues/TRN-24]]: Reliability hardened with protected same-page/browser-Back navigation, visible request IDs, isolated diagram/route load failures and preserved drafts. Deterministic operation and trace ordering verified. Next: [[memory/Issues/TRN-25]].

- [[memory/Issues/TRN-25]]: Typed API response DTOs and generated OpenAPI/machine contracts now have drift checks; root lint/format configuration, read-only CI and dependency-free Obsidian graph filters are established. Next: [[memory/Issues/TRN-26]].

- [[memory/Issues/TRN-26]]: Resource bounds now include both synthetic GNFA states before construction. Cap tests cover generation, UTF-8 regex bytes, trace append, exact verification and shared deadlines without returning partial certified artifacts. Next: [[memory/Issues/TRN-15]].

- [[memory/Issues/TRN-15]]: P0 integration gate evaluated all seven NFR tasks and current-source browser/API workflows. Added six browser cases for remaining acceptor conversions, empty-branch rejection and nonempty shortest-witness replay; all pass. Next: [[memory/Issues/TRN-17]].

- [[memory/Issues/TRN-17]]: All P0 implementation tasks are complete as an internally verified local release candidate. Guides match the running app; TC-01–39 have explicit evidence/status; the executable HTTP demo passes all five machine kinds and seven operations. Next: [[memory/Issues/TRN-16]].

- [[memory/Issues/TRN-16]]: Version 1 machine JSON, validated import preview, layout round-trip and 20 immutable session traces are implemented. Replaying a snapshot preserves the live draft and identifies older revisions. Next: [[memory/Issues/TRN-18]].

- [[memory/Issues/TRN-18]]: Named local projects preserve validated machines and diagram layout across refresh. The practice library adds focused acceptor and transducer exercises. Next: [[memory/Issues/TRN-19]].

- [[memory/Issues/TRN-19]]: Grid, row and circle layouts, bounded undo/redo and SVG/PNG downloads are implemented. Formal edits invalidate stale results and layout-only edits preserve validation. Next: [[memory/Issues/TRN-105]].

- [[memory/Issues/TRN-27]]: Focused security, dependency, correctness and interface reviews completed. Added local Host validation, a five-second upload deadline, bounded table rendering and XML-safe diagram labels.

- [[memory/Issues/TRN-28]]: Transivium v1.0.0 is published on GitHub Releases under the MIT License. All documented P0, P1 and P2 software features are implemented and verified.

- [[memory/Issues/TRN-29]]: Completion checks rerun, class walkthrough verified, guide and final report linked. TC-35, TC-39 and independent human review remain NOT RUN.

- [[memory/Issues/TRN-30]]: Added first-run and restart instructions to [[README]]. The Linux source installation, API and proxy health checks and first Chromium simulation passed.

- [[memory/Issues/TRN-31]]: Setup now calls the virtual environment's Python directly. A fresh Fish launch passed both health checks and the browser simulation.

- [[memory/Issues/TRN-32]]: Resolved the reported suffix DFA mismatch by correcting its accepting state and one transition. Added actionable editor and conversion explanations for empty and universal languages. The full automated suite, live demo and independent small-DFA checks passed.

- [[memory/Issues/TRN-33]]: Added `.github/workflows/`, `.obsidian/`, `.node-version`, `.python-version`, `AGENTS.md` and `CONTRIBUTING.md` to `.gitignore`, untracked them from Git, and rewrote [[README]] for clarity and completeness.
