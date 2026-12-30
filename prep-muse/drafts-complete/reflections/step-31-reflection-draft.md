# Step 31: Keep Personal Data in Its Place — reflection draft

> **DRAFT FOR CARLO APPROVE/EDIT — PREP ONLY, NOT GRADED EVIDENCE.**
> Written 2026-12-30 before this work was done. Do not submit, tag, or present as evidence. Carlo must do the real work, replace every bracket, delete anything untrue, and rewrite in his own words. Zero interviews, pilot users, scores, payments and defences exist at draft time.

Phase: Launch (28-42).

## How Carlo uses this draft
1. Do the step first, in the fork, with real evidence. This draft was written before the work and proves nothing.
2. Approve / edit / reject each line below. If a sentence is not true for you, delete it and write what actually happened.
3. Paste only the final three reflection lines (your own words) at the end of the real `NOTES.md` for this step. Keep this draft in `prep-muse/` only.

## Draft reflection (three lines, to rewrite after the step)
- **What I learned:** I learned that personal data needs a purpose, a place, a retention limit and a deletion route for every field collected. [CARLO: add the specific example from your work that taught you this, or replace the sentence.]
- **What was hard and how I got past it:** The hard part was resisting collecting data just because a form or model might use it later. [CARLO: write what you actually did, what failed first, and link the evidence: [data map, retention/deletion rules].]
- **What I will learn next on my own:** Next I will review each field and delete or anonymise what the job does not need. [CARLO: name the resource, exercise or test and the date you will do it.]

## Evidence that must exist before this reflection can be used
- [data map, retention/deletion rules] — currently: **does not exist yet (prep draft, 2026-12-30).**
- Practice questions: score [CARLO fills after answering solo, before opening answers] / missed domains [CARLO fills]. No score is claimed here.
- Decision log: [link the real entry where Carlo decided, options rejected, who decided.]

## Upstream submission checklist (from local prep scaffold, all unticked)
- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-31-keep-personal-data-in-its-place/NOTES.md`
- [ ] `personal-data-flows.md` lists every flow, with an action you chose and a reason
- [ ] `privacy-filter-eval.md` gives precision and recall per label on at least 100 synthetic texts, including names and scripts from your customers' regions, with the operating point you chose per flow
- [ ] The filter runs beside the Worker on staging (or on your computer on the free plan, noted in `NOTES.md`), with its instance type, memory, timing and cost per 1,000 messages recorded
- [ ] The canary suite passes for every flow that masks or refuses, and runs in CI
- [ ] Every flow fails closed when the filter is down, with a test
- [ ] Your security page and `NOTES.md` describe the filter as a measured layer, never as anonymization or a guarantee
- [ ] Tenant isolation: the placeholder mapping carries the company, is in the cross-tenant suite, is erased by the deletion scripts, and is kept no longer than the retention you chose

## Carlo approval
- [ ] Approved as edited / [ ] Rejected and rewritten / [ ] Step not done yet — draft stays unused
- Carlo initials + date: __________
