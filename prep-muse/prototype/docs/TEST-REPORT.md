# Test report — 2026-12-30 (prep, synthetic only)
Command: `npm test` (`node --test tests/*.test.js`, Node v24, zero deps)
Result: **9 pass, 0 fail.**
- Dataset shape: 12 clean + 3 problem cases; clean entries validate flag-free.
- Totals: income 174250, expense 141450, net 32800 PKR (synthetic, hand-checked).
- Problem cases flagged: P01 missing-amount, P02 possible-duplicate (of S03),
  P03 ambiguous-date; all `needs-human`.
- Approval gate: flagged entry approval throws; double-decision throws.
- Reject/undo append-only log sequence verified; history never deleted.
- Monthly close + ask-the-books use approved entries only (stock = 79500).
- Invalid amount/kind refused. Worker `/health` + `/api/review-queue` verified
  in-process (no network, no deployment).
Local serve smoke: `python3 -m http.server 8788` → index/app/data HTTP 200,
"SYNTHETIC DEMO" banner present. No browser screenshot claimed.
