# Run log — B4 Founders Academy prep prototype verification

> **PREP / SYNTHETIC VERIFICATION ONLY — NOT Mohammed Ibrahim Memon's graded run evidence.**
> Re-run by Muse on 2026-12-31 (Asia/Karachi, early morning PKT) against fork main at `cc47255` to confirm the
> preparation prototype in `docs/prep/` actually executes. All data is invented/
> synthetic. This log claims no bootcamp step done, no score, no defence and
> no submission readiness. Graded evidence for this bootcamp remains 0% until
> Mohammed Ibrahim Memon does the real steps himself.

Result summary: 9 Node tests on the synthetic Ledger Desk prototype: 12 clean + 3 problem cases (missing amount, duplicate, ambiguous date) flagged never-ready, hand-checkable totals (income 174250, expense 141450, net 32800 PKR synthetic), approval gate, append-only reject/undo, monthly close on approved entries only.

## Command

```text
cd docs/prep/prototype
npm test --silent
```

Exit status: 0

```text
✔ synthetic dataset shape: 12 clean + 3 problem cases, all invented (2.361133ms)
✔ hand-checkable totals: income 174250, expense 141450, net 32800 PKR (synthetic) (0.345409ms)
✔ problem cases are flagged, never ready: missing amount, duplicate, ambiguous date (0.853871ms)
✔ approval gate: flagged entries cannot be approved; clean ones can, once (1.016104ms)
✔ reject + undo are append-only log actions, history is never deleted (0.479349ms)
✔ monthly close + ask-the-books use APPROVED entries only (0.575343ms)
✔ invalid amounts/kinds are refused by validation (0.238247ms)
✔ worker /health declares synthetic, not evidence (51.751433ms)
✔ worker review queue flags all 3 problem cases (2.207593ms)
ℹ tests 9
ℹ suites 0
ℹ pass 9
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 220.181608
```
