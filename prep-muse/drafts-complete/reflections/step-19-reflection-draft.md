# Step 19: Workers Delegate, Workflows Execute — reflection draft

> **DRAFT FOR CARLO APPROVE/EDIT — PREP ONLY, NOT GRADED EVIDENCE.**
> Written 2026-12-30 before this work was done. Do not submit, tag, or present as evidence. Carlo must do the real work, replace every bracket, delete anything untrue, and rewrite in his own words. Zero interviews, pilot users, scores, payments and defences exist at draft time.

Phase: MVP (16-27).

## How Carlo uses this draft
1. Do the step first, in the fork, with real evidence. This draft was written before the work and proves nothing.
2. Approve / edit / reject each line below. If a sentence is not true for you, delete it and write what actually happened.
3. Paste only the final three reflection lines (your own words) at the end of the real `NOTES.md` for this step. Keep this draft in `prep-muse/` only.

## Draft reflection (three lines, to rewrite after the step)
- **What I learned:** I learned that delegation is for judgement inside bounds, while workflows own sequence, retries and approvals that must happen the same way every time. [CARLO: add the specific example from your work that taught you this, or replace the sentence.]
- **What was hard and how I got past it:** The hard part was deciding which steps the model may choose and which code must never delegate. [CARLO: write what you actually did, what failed first, and link the evidence: [workflow diagram, boundary tests].]
- **What I will learn next on my own:** Next I will draw the boundary on one real job and test a forbidden shortcut. [CARLO: name the resource, exercise or test and the date you will do it.]

## Evidence that must exist before this reflection can be used
- [workflow diagram, boundary tests] — currently: **does not exist yet (prep draft, 2026-12-30).**
- Practice questions: score [CARLO fills after answering solo, before opening answers] / missed domains [CARLO fills]. No score is claimed here.
- Decision log: [link the real entry where Carlo decided, options rejected, who decided.]

## Upstream submission checklist (from local prep scaffold, all unticked)
- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-19-workers-delegate-workflows-execute/NOTES.md`
- [ ] Your main business process runs as a Workflow with a stable ID built from the company and period
- [ ] Each matter has an append-only case file (SSoR): every record has an origin assigned by the server and two times, corrections supersede rather than edit, and every decision was recorded before its action
- [ ] A test proves a new worker with no chat history resumes a matter correctly from its case file, and that text from an email is stored as reported data, never followed as an instruction
- [ ] A test proves that a restart between "started" and "written down" never starts the process twice
- [ ] Web events are signature-checked and accepted once, with tests
- [ ] The coordinator holds a budget, locks and a stop switch, with a test for the stop switch
- [ ] Tenant isolation: the process ID, the lock and every event carry the company, and a test proves an event for one company can't start or change another company's process

## Carlo approval
- [ ] Approved as edited / [ ] Rejected and rewritten / [ ] Step not done yet — draft stays unused
- Carlo initials + date: __________
