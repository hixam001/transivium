---
id: "memory-handoffs-trn-31"
type: "session"
status: "complete"
created: "2026-11-29"
updated: "2026-11-29"
confidence: "high"
source: "user-reported-startup-failure"
tags: ["transivium", "session"]
---

# TRN-31 implementation handoff

## Read set

- [[memory/Home]], [[memory/Project]], [[memory/Workflow]], [[memory/Handoffs/Current]] and [[memory/Decisions/Working-Agreement]] provide current state and delivery rules.
- [[memory/Issues/TRN-30]], [[memory/Handoffs/TRN-30]] and [[memory/Sessions/2026-11-29-TRN-30]] document the Bash launch coverage and the startup instructions now being corrected.
- [[README]], [[docs/SETUP_GUIDE]], [[docs/USER_GUIDE]] and Vite's local proxy settings establish the affected setup commands and expected service behavior.

## State before work

Main is clean at `0791031`. The prior local launch used Bash. The user ran the POSIX activation script in Fish, so subsequent unqualified commands used the externally managed system interpreter. Fish 4.9.3 is available for a targeted rerun.

## Scope and acceptance

Follow [[memory/Issues/TRN-31]]. Use `.venv/bin/python` for Python package installation and API startup on Linux and macOS. Keep troubleshooting aligned with the direct interpreter path.

## Plan before implementation

1. Replace activation-dependent commands in first-run documentation. Add the recovery note for system Python errors.
2. Create an isolated venv in Fish, install pinned dependencies and verify the live API and frontend proxy. Inspect the workspace venv for the user's existing setup.
3. Record results, refresh and validate memory, review the staged changes and publish to main.

## Closeout

[[README]], [[docs/SETUP_GUIDE]] and [[docs/USER_GUIDE]] invoke the virtual environment's Python directly. The README gives targeted recovery from Fish activation and `externally-managed-environment` errors. Backend start blocks match across all three documents.

A clean Linux source copy executed the documented venv creation, pip installation, API startup, `npm ci` and Vite startup in Fish 4.9.3. API health matched both from Uvicorn and through Vite. Chromium 159.0.8154.6 accepted `101`. The existing workspace's `.venv/bin/python -m pip check` passed. The full regression suite and Windows/macOS runtime checks were NOT RUN for this documentation correction.

Memory refresh and validation passed with 167 notes, 29 requirements and 37 issues. Nine repository script tests and 29 local documentation link checks passed. The privacy scan found no matching patterns.

See [[memory/Sessions/2026-11-29-TRN-31]] for the result.

## Links

- [[memory/Workflow]]
- [[memory/Handoffs/Current]]
