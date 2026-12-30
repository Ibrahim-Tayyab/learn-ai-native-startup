# Step 05: The Cloud in an Afternoon — reflection draft

> **DRAFT FOR CARLO APPROVE/EDIT — PREP ONLY, NOT GRADED EVIDENCE.**
> Written 2026-12-30 before this work was done. Do not submit, tag, or present as evidence. Carlo must do the real work, replace every bracket, delete anything untrue, and rewrite in his own words. Zero interviews, pilot users, scores, payments and defences exist at draft time.

Phase: Founder's Toolkit (00-06).

## How Carlo uses this draft
1. Do the step first, in the fork, with real evidence. This draft was written before the work and proves nothing.
2. Approve / edit / reject each line below. If a sentence is not true for you, delete it and write what actually happened.
3. Paste only the final three reflection lines (your own words) at the end of the real `NOTES.md` for this step. Keep this draft in `docs/prep/` only.

## Draft reflection (three lines, to rewrite after the step)
- **What I learned:** I learned that deploying early exposes secrets, limits, logs and rollback while the product is still small enough to fix safely. [CARLO: add the specific example from your work that taught you this, or replace the sentence.]
- **What was hard and how I got past it:** The hard part was keeping credentials and spending limits separate from code and from my other projects. [CARLO: write what you actually did, what failed first, and link the evidence: [staging URL, deploy log, spend-limit screenshot with secrets hidden].]
- **What I will learn next on my own:** Next I will set billing alerts and rehearse rollback before any real user arrives. [CARLO: name the resource, exercise or test and the date you will do it.]

## Evidence that must exist before this reflection can be used
- [staging URL, deploy log, spend-limit screenshot with secrets hidden] — currently: **does not exist yet (prep draft, 2026-12-30).**
- Practice questions: score [CARLO fills after answering solo, before opening answers] / missed domains [CARLO fills]. No score is claimed here.
- Decision log: [link the real entry where Carlo decided, options rejected, who decided.]

## Upstream submission checklist (from local prep scaffold, all unticked)
- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-05-the-cloud-in-an-afternoon/NOTES.md`
- [ ] A billing notification was set before the first deploy, and `NOTES.md` says so
- [ ] The connection string is only in a git-ignored `.dev.vars` and in Worker secrets
- [ ] Tenant isolation: a query as one company can't see the other company's rows, even when it asks for them, and a query with no company set sees nothing; tests prove both
- [ ] `cloud.png` shows the deployed `/rows` route, and `CLEANUP.md` records each resource deleted
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** any decision this step asked of you is in `venture/docs/decision-log.md`, with the options you weighed and who decided it, and the main one is yours

## Carlo approval
- [ ] Approved as edited / [ ] Rejected and rewritten / [ ] Step not done yet — draft stays unused
- Carlo initials + date: __________
