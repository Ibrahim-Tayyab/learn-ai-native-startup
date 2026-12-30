# Step 30: Tenant Walls and Deletion — reflection draft

> **DRAFT FOR CARLO APPROVE/EDIT — PREP ONLY, NOT GRADED EVIDENCE.**
> Written 2026-12-30 before this work was done. Do not submit, tag, or present as evidence. Carlo must do the real work, replace every bracket, delete anything untrue, and rewrite in his own words. Zero interviews, pilot users, scores, payments and defences exist at draft time.

Phase: Launch (28-42).

## How Carlo uses this draft
1. Do the step first, in the fork, with real evidence. This draft was written before the work and proves nothing.
2. Approve / edit / reject each line below. If a sentence is not true for you, delete it and write what actually happened.
3. Paste only the final three reflection lines (your own words) at the end of the real `NOTES.md` for this step. Keep this draft in `docs/prep/` only.

## Draft reflection (three lines, to rewrite after the step)
- **What I learned:** I learned that tenant isolation must come from authenticated identity in code, and deletion must remove data everywhere it was copied. [CARLO: add the specific example from your work that taught you this, or replace the sentence.]
- **What was hard and how I got past it:** The hard part was finding hidden copies in logs, caches, exports and backups. [CARLO: write what you actually did, what failed first, and link the evidence: [cross-tenant suite, deletion verification].]
- **What I will learn next on my own:** Next I will run cross-tenant and deletion tests in CI on every release. [CARLO: name the resource, exercise or test and the date you will do it.]

## Evidence that must exist before this reflection can be used
- [cross-tenant suite, deletion verification] — currently: **does not exist yet (prep draft, 2026-12-30).**
- Practice questions: score [CARLO fills after answering solo, before opening answers] / missed domains [CARLO fills]. No score is claimed here.
- Decision log: [link the real entry where Carlo decided, options rejected, who decided.]

## Upstream submission checklist (from local prep scaffold, all unticked)
- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-30-tenant-walls-and-deletion/NOTES.md`
- [ ] `stores.md` lists every store with its tenant key and deletion method
- [ ] The cross-tenant suite covers every store and runs in CI; every later step keeps it passing
- [ ] The injected-invoice attack from Chapter 35's story fails, with a test
- [ ] Deletion works with a lineage record and verification, and `deletion.md` says honestly what it can't delete
- [ ] Deleting a customer erases the personal content in the case files and the door's records without rewriting their history: an erasure record is appended, with a test
- [ ] Tenant isolation: each customer's connectors use its own credentials, with a test
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently

## Carlo approval
- [ ] Approved as edited / [ ] Rejected and rewritten / [ ] Step not done yet — draft stays unused
- Carlo initials + date: __________
