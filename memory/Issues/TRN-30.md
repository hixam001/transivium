---
id: "memory-issues-trn-30"
type: "reference"
status: "active"
created: "2026-11-29"
updated: "2026-11-29"
confidence: "high"
source: "user-request-and-repository-evidence"
tags: ["transivium", "documentation"]
issue_key: "TRN-30"
issue_type: "Task"
summary: "Document first launch and restart in the README"
issue_status: "Done"
priority: "P0"
epic: "TRN-104"
depends_on: ["TRN-29"]
requirements: []
tests: []
estimate_person_days: null
---

# TRN-30 — README launch instructions

## Acceptance criteria

- [x] Explain prerequisites, dependency installation and two-terminal launch directly in the README.
- [x] Include the backend health response, frontend URL, a first simulation, restart, and troubleshooting.
- [x] Verify the Linux launch against the live workspace and record platform coverage.

## Executed evidence

Fresh Linux source installation passed. Direct and proxied health checks matched the README. Chromium completed the documented `101` run with an acceptance result. Windows and macOS launch checks were NOT RUN.

## Links

- [[README]]
- [[memory/Issues/TRN-02]]
- [[memory/Issues/TRN-29]]
- [[memory/Handoffs/TRN-30]]
- [[memory/Sessions/2026-11-29-TRN-30]]
