# Step 23: Long Work in the Chat: Tasks, Events and Confirmations — reflection draft

> **DRAFT FOR CARLO APPROVE/EDIT — PREP ONLY, NOT GRADED EVIDENCE.**
> Written 2026-12-30 before this work was done. Do not submit, tag, or present as evidence. Carlo must do the real work, replace every bracket, delete anything untrue, and rewrite in his own words. Zero interviews, pilot users, scores, payments and defences exist at draft time.

Phase: MVP (16-27).

## How Carlo uses this draft
1. Do the step first, in the fork, with real evidence. This draft was written before the work and proves nothing.
2. Approve / edit / reject each line below. If a sentence is not true for you, delete it and write what actually happened.
3. Paste only the final three reflection lines (your own words) at the end of the real `NOTES.md` for this step. Keep this draft in `docs/prep/` only.

## Draft reflection (three lines, to rewrite after the step)
- **What I learned:** I learned that long work needs visible state: tasks, events and confirmations stop users guessing whether anything happened. [CARLO: add the specific example from your work that taught you this, or replace the sentence.]
- **What was hard and how I got past it:** The hard part was handling partial failure and cancellation without leaving work half-applied. [CARLO: write what you actually did, what failed first, and link the evidence: [task/event trace, cancellation test].]
- **What I will learn next on my own:** Next I will test cancel, retry and duplicate-event paths before launch. [CARLO: name the resource, exercise or test and the date you will do it.]

## Evidence that must exist before this reflection can be used
- [task/event trace, cancellation test] — currently: **does not exist yet (prep draft, 2026-12-30).**
- Practice questions: score [CARLO fills after answering solo, before opening answers] / missed domains [CARLO fills]. No score is claimed here.
- Decision log: [link the real entry where Carlo decided, options rejected, who decided.]

## Upstream submission checklist (from local prep scaffold, all unticked)
- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-23-long-work-in-the-chat/NOTES.md`
- [ ] Long work runs as an MCP Task backed by your Workflow, with a status tool as the fallback
- [ ] Events go out through a Queue, carry no record contents, and reach only the same company
- [ ] Every irreversible action asks for confirmation, with a sealed `requestState` and a two-call fallback, with tests for replay and expiry
- [ ] A person removed or demoted mid-run stops the work before the next consequential step, with a test
- [ ] Tenant isolation: a task handle, status or event from one company can't be read by another, with a test
- [ ] `claude.png` and `chatgpt.png` show a task started and a confirmation asked; `NOTES.md` says which fallbacks each app needed
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently

## Carlo approval
- [ ] Approved as edited / [ ] Rejected and rewritten / [ ] Step not done yet — draft stays unused
- Carlo initials + date: __________
