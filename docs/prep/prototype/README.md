# Ledger Desk synthetic prototype — PREP ONLY, NOT EVIDENCE

> Step-14 prop for Founders Academy (B4), built 2026-12-30 in prep.
> **All data is invented** ("Example Traders — synthetic"). Zero interviews,
> zero pilot users, zero payments, zero letters of intent. Nothing here may
> be copied into step NOTES, evidence, pricing claims, or a pilot report.
> Fabricating interviews/pilot evidence is an automatic fail (upstream
> SUBMITTING.md). Real graded work goes in `venture/` + step `NOTES.md`.

![Architecture](assets/architecture.svg)

## What it shows (three screens, one job)
1. **Intake** — 12 invented entries + 3 deliberate problem cases; every field
   shows its source and confidence.
2. **Review queue** — human approves/rejects; flagged entries (missing
   amount, possible duplicate, ambiguous date, low confidence) **cannot** be
   approved. There is no auto-send / auto-charge path in the code.
3. **Monthly close + log** — totals from approved entries only, deterministic
   "ask the books", append-only log (undo = reversal entry, never delete).
   English / Roman Urdu label toggle for shop-floor sessions.

Hand-checkable synthetic totals (all 12 approved): income Rs 174,250 ·
expense Rs 141,450 · **net Rs 32,800**.

## Run locally (no install, no keys, works offline)
```bash
npm test                 # 9 tests, node:test, zero dependencies
npm run serve            # http://127.0.0.1:8788  (static prop)
```
Requires Node 20+ for tests; the page itself is static HTML/CSS/JS.

## Layout
- `src/data.js` — synthetic dataset (labelled, invented)
- `src/ledger.js` — pure core: validation, duplicates, review gate, close, ask
- `src/worker.js` — Cloudflare Worker entry (health / review-queue / ask)
- `index.html`, `app.js`, `styles.css` — low-graphics phone-readable prop
- `tests/` — ledger + worker tests · `assets/architecture.svg`
- `docs/DEPLOYMENT-RUNBOOK.md` · `docs/SESSION-SCRIPT.md` · `docs/TEST-REPORT.md`

## Deployment status
**Not deployed.** Local test only + runbook — see
[docs/DEPLOYMENT-RUNBOOK.md](docs/DEPLOYMENT-RUNBOOK.md) for why and the exact
free-tier steps Mohammed Ibrahim Memon runs after venture/budget/spend-limit decisions.
No deployment URL exists; do not invent one.
