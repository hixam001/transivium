---
id: "memory-issues-trn-31"
type: "reference"
status: "active"
created: "2026-11-29"
updated: "2026-11-29"
confidence: "high"
source: "user-reported-startup-failure"
tags: ["transivium", "documentation"]
issue_key: "TRN-31"
issue_type: "Task"
summary: "Make backend launch instructions work in Fish"
issue_status: "Done"
priority: "P0"
epic: "TRN-104"
depends_on: ["TRN-30"]
requirements: []
tests: []
estimate_person_days: null
---

# TRN-31 — Fish-compatible backend launch

## Acceptance criteria

- [x] The README, setup guide and user guide install and launch with the virtual environment's Python directly.
- [x] The README explains recovery when startup uses system Python after a shell activation error.
- [x] A fresh virtual environment installs dependencies and serves the expected health response when launched in Fish.

## Executed evidence

Fish 4.9.3 installed both sets of pinned dependencies from a fresh Linux source copy. Direct and proxied health checks passed. Chromium accepted `101` in the sample DFA. The workspace environment passed `pip check`.

## Links

- [[README]]
- [[memory/Issues/TRN-30]]
- [[memory/Handoffs/TRN-31]]
- [[memory/Sessions/2026-11-29-TRN-31]]
