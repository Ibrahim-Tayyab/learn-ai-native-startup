# Step 44: Releases and Typed Tools — reflection draft

> **DRAFT FOR CARLO APPROVE/EDIT — PREP ONLY, NOT GRADED EVIDENCE.**
> Written 2026-12-30 before this work was done. Do not submit, tag, or present as evidence. Carlo must do the real work, replace every bracket, delete anything untrue, and rewrite in his own words. Zero interviews, pilot users, scores, payments and defences exist at draft time.

Phase: Scale (43-51).

## How Carlo uses this draft
1. Do the step first, in the fork, with real evidence. This draft was written before the work and proves nothing.
2. Approve / edit / reject each line below. If a sentence is not true for you, delete it and write what actually happened.
3. Paste only the final three reflection lines (your own words) at the end of the real `NOTES.md` for this step. Keep this draft in `docs/prep/` only.

## Draft reflection (three lines, to rewrite after the step)
- **What I learned:** I learned that typed tools and disciplined releases make change safe: schemas catch misuse and versions make rollback possible. [CARLO: add the specific example from your work that taught you this, or replace the sentence.]
- **What was hard and how I got past it:** The hard part was keeping backward compatibility while still fixing unsafe tool behaviour. [CARLO: write what you actually did, what failed first, and link the evidence: [release notes, schema tests, rollback record].]
- **What I will learn next on my own:** Next I will deprecate with a date and test old and new clients. [CARLO: name the resource, exercise or test and the date you will do it.]

## Evidence that must exist before this reflection can be used
- [release notes, schema tests, rollback record] — currently: **does not exist yet (prep draft, 2026-12-30).**
- Practice questions: score [CARLO fills after answering solo, before opening answers] / missed domains [CARLO fills]. No score is claimed here.
- Decision log: [link the real entry where Carlo decided, options rejected, who decided.]

## Upstream submission checklist (from local prep scaffold, all unticked)
- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-44-releases-and-typed-tools/NOTES.md`
- [ ] Immutable releases with manifests, a canary on about one assignment in ten, and rollback, with tests, and no release promoted that fails the step 31 canary suite
- [ ] One repeated activity turned into a typed tool that calls no model, specified and approved by you
- [ ] A learning budget with stop rules
- [ ] `learning-report.md` gives the verified autonomy rate and cost per assignment before and after, from measured numbers
- [ ] Tenant isolation: a company's release and canary only ever run on that company's assignments, with a test
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers

## Carlo approval
- [ ] Approved as edited / [ ] Rejected and rewritten / [ ] Step not done yet — draft stays unused
- Carlo initials + date: __________
