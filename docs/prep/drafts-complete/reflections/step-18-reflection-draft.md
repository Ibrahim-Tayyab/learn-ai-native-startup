# Step 18: Build the Durable Worker — reflection draft

> **DRAFT FOR CARLO APPROVE/EDIT — PREP ONLY, NOT GRADED EVIDENCE.**
> Written 2026-12-30 before this work was done. Do not submit, tag, or present as evidence. Carlo must do the real work, replace every bracket, delete anything untrue, and rewrite in his own words. Zero interviews, pilot users, scores, payments and defences exist at draft time.

Phase: MVP (16-27).

## How Carlo uses this draft
1. Do the step first, in the fork, with real evidence. This draft was written before the work and proves nothing.
2. Approve / edit / reject each line below. If a sentence is not true for you, delete it and write what actually happened.
3. Paste only the final three reflection lines (your own words) at the end of the real `NOTES.md` for this step. Keep this draft in `docs/prep/` only.

## Draft reflection (three lines, to rewrite after the step)
- **What I learned:** I learned that durable work survives retries and restarts only when state, idempotency and side effects are designed, not hoped for. [CARLO: add the specific example from your work that taught you this, or replace the sentence.]
- **What was hard and how I got past it:** The hard part was finding where a repeated run could send, charge or write twice. [CARLO: write what you actually did, what failed first, and link the evidence: [worker run trace, retry/idempotency tests].]
- **What I will learn next on my own:** Next I will add a failure test for every external side effect. [CARLO: name the resource, exercise or test and the date you will do it.]

## Evidence that must exist before this reflection can be used
- [worker run trace, retry/idempotency tests] — currently: **does not exist yet (prep draft, 2026-12-30).**
- Practice questions: score [CARLO fills after answering solo, before opening answers] / missed domains [CARLO fills]. No score is claimed here.
- Decision log: [link the real entry where Carlo decided, options rejected, who decided.]

## Upstream submission checklist (from local prep scaffold, all unticked)
- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-18-build-the-durable-worker/NOTES.md`
- [ ] The worker runs on Pi Durable with one Durable Object per conversation, named from the company and conversation
- [ ] Every side effect is replay-safe with a saved key, and a test proves a crash after posting never posts twice
- [ ] The approval waits through a signed, expiring link, with tests for approve, reject and expiry
- [ ] You checked the five mistakes of 33.8 yourself, not Claude, and `NOTES.md` records what you found
- [ ] `cost-report.md` prices fifty jobs and compares them with step 13
- [ ] Tools reach the customer's records only through the governed door (DSoR), which records evidence for every action, with native-neon and fake adapters passing one contract test suite
- [ ] The door records every decision before answering (refusals included) and an intent record before every side effect, the audit table can't be updated or deleted by the app, and its tests are named after the DSoR requireme

## Carlo approval
- [ ] Approved as edited / [ ] Rejected and rewritten / [ ] Step not done yet — draft stays unused
- Carlo initials + date: __________
