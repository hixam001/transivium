---
id: "doc-user-guide"
type: "reference"
status: "active"
created: "2026-11-24"
updated: "2026-11-29"
confidence: "high"
source: "implementation-and-executed-checks"
tags: ["transivium", "documentation"]
---

# Transivium User Guide

**Version 1.0.0** · Build and trace a finite machine, then demonstrate what its verified conversion preserves. If you are preparing a class demonstration, start with the DFA exercise and follow it with the shortest-witness and transducer exercises.

## 1. Start the studio

Get the [v1.0.0 source release](https://github.com/hixam001/transivium/releases/tag/v1.0.0) or use an existing checkout. The verified toolchain uses Python 3.14.10 and Node 26.13.1. Run the following commands from the repository root on Linux or macOS. For Windows, see the [PowerShell commands in the README](../README.md#2-start-the-backend-in-terminal-1).

In the first terminal, install and start the API.

```bash
cd backend
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

In a second terminal, install and start the browser interface.

```bash
cd frontend
npm ci
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

Keep both terminals open. Visit [the workspace](http://127.0.0.1:5173) to open **Ends in 01**. The [API health page](http://127.0.0.1:8000/api/v1/health) should show `{"status":"ok","apiVersion":"v1"}`. Use `Ctrl+C` in each terminal when you are finished.

## 2. Build, run and export your first DFA

The goal is to accept exactly the binary strings that end in `01`. You can load **Ends in 01** from **Explore examples** and skip to step 4, or build it yourself as follows.

1. In **Workspace**, set **Machine type** to **DFA**, then select **New machine**. Keep the input alphabet `0, 1` and start state `q0`.
2. Select **Add state** twice to create `q1` and `q2`. Select `q2` under **Selected state** and check **Accepting state**. Leave `q0` and `q1` unmarked.
3. Fill the **Transition table** with the destinations below. Use the dropdown in each cell.

   | State | On `0` | On `1` |
   |---|---|---|
   | `q0` (start) | `q1` | `q0` |
   | `q1` | `q1` | `q2` |
   | `q2` (accepting) | `q1` | `q0` |

4. Select **Validate machine** and check for **All formal checks passed.** Enter `101` in **Input string** and select **Run input**. The trace starts at step 0 in `q0`. Advance with **Next step** or select a trace row. The path is `q0 → q0 → q1 → q2`, ending in **Accepted**. Try `10` and check that the final step in `q1` shows **Rejected**. **Run empty input** evaluates just `q0`, which also rejects.
5. Under **Convert & verify**, choose **DFA → regular expression** and select **Convert machine**. Inspect the GNFA elimination steps and look for **Exactly verified**. `(0|1)*01` is one expression for this language. The app can emit a different equivalent expression.
6. Select **Download regex JSON** to keep the expression, declared alphabet, canonical minimal DFA and verification result together. If you use **Copy expression**, share the full alphabet `{0,1}` separately. The canonical reference has three states.

Play, pause, step back or reset to inspect the same trace. Formal edits require fresh validation and a new run. Layout changes leave formal validation intact.

## 3. Compare two acceptors

1. Open **Compare languages**. Set the left example to **D01 · Ends in 01** and the right example to **D04 · Empty language**. Accept a replacement prompt if one appears.
2. Select **Validate left**, **Validate right**, then **Compare languages** in the main panel. Both machines must use the same declared alphabet.
3. The shortest distinguishing input is `01`. Select **Run witness on both** to see that the left machine accepts and the right machine rejects.
4. Replace the right example with **D02 · Redundant DFA**, validate that side and compare again. The app reports exact language equality despite the different state counts. Try **D03 · All binary strings** against **D04 · Empty language** to see an empty witness, displayed as ε.

## 4. Compare Mealy and Moore outputs

1. In **Explore examples**, load **Bit inverter** and validate it. Run `0101` and select step 4. The Mealy machine emits `1010`, one output per consumed symbol.
2. In **Convert & verify**, run **Mealy → Moore**. Inspect **Exactly verified** and the state/output mapping. Save a machine copy first if you want both drafts, then select **Adopt result as draft** and confirm.
3. Validate the adopted Moore machine, run `0101` and inspect step 4. The full **Output prefix** is `01010`. The **Initial Moore output** is `0`, and the **Normalized output** is `1010`.
4. Select **Run empty input**. The Moore machine still displays its initial `0` and the normalized stream is empty. Transducer traces report completion and outputs.

## 5. Edit and convert other machines

| Kind | Editing rule | Available conversions |
|---|---|---|
| DFA | Give every state one destination per input symbol. An acceptor may have zero or more accepting states. | Minimize DFA, DFA → regular expression |
| NFA | Give each state zero or more destinations per input symbol. Use `Ctrl` or `⌘` to select multiple destinations. | NFA → DFA |
| ε-NFA | Use the additional ε column for transitions that consume no input. | ε-NFA → NFA, ε-NFA → DFA |
| Mealy | Set a nonempty output alphabet and an output on every transition. Give each state one transition per input symbol. | Mealy → Moore |
| Moore | Set a nonempty output alphabet and one output on every state. Give each state one transition per input symbol. | Moore → Mealy |

Use exactly one start state and unique single ASCII letters or digits as alphabet symbols. Separate symbols with commas in alphabet fields and enter input strings without separators. Use **Run empty input** to test ε. The diagram and table share a draft. You can edit through the table and forms with a keyboard. Large tables provide **Jump to state**.

For an ε-NFA exercise, load **Epsilon cycle**, validate and run empty input. Inspect the initial closure and the acceptance verdict. Convert to DFA and inspect how the derivation groups states into subsets. Use **Adopt result as draft** only when you are ready to start editing the generated machine.

## 6. Save, restore and share work

| What to keep | Where to find it | How to reuse it |
|---|---|---|
| Named project | Validate, enter a name under **Projects and examples**, then select **Save project**. | Select it, choose **Open project** and confirm replacement. Up to 12 projects persist in this browser profile at the same local address. |
| Editable machine and layout | Validate, then select **Download machine JSON** in **Machine files**. | Select **Choose machine JSON**, inspect the validated preview and confirm import. |
| Verified regex | Select **Download regex JSON** after a successful DFA export. | Share the file or use its expression and alphabet in a compatible formal regex tool. The artifact documents the canonical DFA. |
| Diagram for a report | Below the state diagram, choose a **Layout preset**, select **Apply layout**, then download SVG or PNG. | Use SVG for scalable figures or PNG for a raster image up to 4,096 pixels per side. |
| Recent simulation | Open **Run history**. | Replay any of the 20 latest completed simulations in this session. Older revisions are labeled. |

A page refresh clears the active draft and run history. Save or download before refreshing. **Undo edit** and **Redo edit** cover up to 30 editor changes. Use **Practice example** in **Projects and examples** for exercises on minimization, language comparison, regex and parity.

## 7. Exchange a formal regular expression

Formal-v1 uses `|` for union, adjacent symbols for concatenation, `*` for repetition and parentheses for grouping. `ε` denotes the empty string and `∅` denotes the empty language. The grammar excludes spaces and programming-regex operators such as `+`, `?` and character classes. Include the entire declared alphabet even if the expression mentions only some of its symbols.

For an independent exchange, import the expression and full alphabet in the other simulator, complete and minimize that simulator's DFA, then compare it with the source. For **Ends in 01**, the resulting minimal complete DFA should have three states. Its state names and layout can differ. The partner evaluation procedure and current status are in the [external validation guide](RELEASE_VALIDATION.md).

## 8. Troubleshoot

| Symptom | What to do |
|---|---|
| The workspace or health route fails to load | Check the corresponding terminal for startup errors. Use `127.0.0.1:5173` for the workspace and `127.0.0.1:8000` for the API. |
| Run or Convert is disabled | Select **Validate machine**. Fix the reported alphabet, start, transition or output issues and validate again. |
| Minimization returns one rejecting state or regex export shows `∅` | The current DFA has no accepting state reachable from its start. Check **Accepting state** for the intended final states, then test an input that should accept and one that should reject before converting again. |
| An input symbol is rejected by validation | Check that each character belongs to the declared alphabet. Use the dedicated empty-input button for ε. |
| A conversion reports a limit or deadline | Reduce the machine or minimize the source DFA before exporting a regex. Retry and wait for **Exactly verified** before exporting. |
| You need to report a failure | Include the version, operation, minimal machine and input, expected and actual result, and the request ID if shown. |

For the full project scope, proof methods and test results, see the [Final Project Report](FINAL_REPORT.md). For the automated classroom demo, run `python3 scripts/demo.py` from the repository root while the API is running.

## Related project notes

- [[memory/Home]]
- [[memory/References/Documentation-Review]]
- [[docs/TEST_EVIDENCE]]
