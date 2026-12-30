# Step 37: Get Paid — reflection draft

> **DRAFT FOR CARLO APPROVE/EDIT — PREP ONLY, NOT GRADED EVIDENCE.**
> Written 2026-12-30 before this work was done. Do not submit, tag, or present as evidence. Carlo must do the real work, replace every bracket, delete anything untrue, and rewrite in his own words. Zero interviews, pilot users, scores, payments and defences exist at draft time.

Phase: Launch (28-42).

## How Carlo uses this draft
1. Do the step first, in the fork, with real evidence. This draft was written before the work and proves nothing.
2. Approve / edit / reject each line below. If a sentence is not true for you, delete it and write what actually happened.
3. Paste only the final three reflection lines (your own words) at the end of the real `NOTES.md` for this step. Keep this draft in `docs/prep/` only.

## Draft reflection (three lines, to rewrite after the step)
- **What I learned:** I learned that getting paid is part of the product: invoice, payment, receipt, refund and failed-payment paths all need approval and records. [CARLO: add the specific example from your work that taught you this, or replace the sentence.]
- **What was hard and how I got past it:** The hard part was choosing a payment route that works for Pakistani customers without inventing compliance. [CARLO: write what you actually did, what failed first, and link the evidence: [sandbox payment evidence, pricing/invoice template].]
- **What I will learn next on my own:** Next I will test sandbox payment, failure and refund before charging anyone. [CARLO: name the resource, exercise or test and the date you will do it.]

## Evidence that must exist before this reflection can be used
- [sandbox payment evidence, pricing/invoice template] — currently: **does not exist yet (prep draft, 2026-12-30).**
- Practice questions: score [CARLO fills after answering solo, before opening answers] / missed domains [CARLO fills]. No score is claimed here.
- Decision log: [link the real entry where Carlo decided, options rejected, who decided.]

## Upstream submission checklist (from local prep scaffold, all unticked)
- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-37-get-paid/NOTES.md`
- [ ] Prices in Stripe test mode (or your processor's sandbox), charging per accepted result, metered from usage rows with idempotency keys
- [ ] The paid check runs on the server on every API call, MCP call and process start; payment never happens inside a chat
- [ ] `pricing.md`, `order-form.md`, `terms.md`, `renewal.md` and `payments-from-abroad.md` are written
- [ ] If a customer paid for real, a redacted invoice is in `venture/evidence/payments/`
- [ ] Tenant isolation: one company's usage never appears on another's invoice, with a test
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers

## Carlo approval
- [ ] Approved as edited / [ ] Rejected and rewritten / [ ] Step not done yet — draft stays unused
- Carlo initials + date: __________
