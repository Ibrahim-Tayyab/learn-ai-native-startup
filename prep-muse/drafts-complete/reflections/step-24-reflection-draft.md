# Step 24: Security Review Before Any User — reflection draft

> **DRAFT FOR CARLO APPROVE/EDIT — PREP ONLY, NOT GRADED EVIDENCE.**
> Written 2026-12-30 before this work was done. Do not submit, tag, or present as evidence. Carlo must do the real work, replace every bracket, delete anything untrue, and rewrite in his own words. Zero interviews, pilot users, scores, payments and defences exist at draft time.

Phase: MVP (16-27). Defence required (own voice).

## How Carlo uses this draft
1. Do the step first, in the fork, with real evidence. This draft was written before the work and proves nothing.
2. Approve / edit / reject each line below. If a sentence is not true for you, delete it and write what actually happened.
3. Paste only the final three reflection lines (your own words) at the end of the real `NOTES.md` for this step. Keep this draft in `prep-muse/` only.

## Draft reflection (three lines, to rewrite after the step)
- **What I learned:** I learned that security review before users is cheaper than incident response after them, especially tenant walls, secrets and approval bypasses. [CARLO: add the specific example from your work that taught you this, or replace the sentence.]
- **What was hard and how I got past it:** The hard part was thinking like an attacker against my own shortcuts, including prompt-driven ones. [CARLO: write what you actually did, what failed first, and link the evidence: [security review, fixed findings, retest evidence].]
- **What I will learn next on my own:** Next I will fix findings by severity and retest the exact exploit path. [CARLO: name the resource, exercise or test and the date you will do it.]

## Evidence that must exist before this reflection can be used
- [security review, fixed findings, retest evidence] — currently: **does not exist yet (prep draft, 2026-12-30).**
- Practice questions: score [CARLO fills after answering solo, before opening answers] / missed domains [CARLO fills]. No score is claimed here.
- Decision log: [link the real entry where Carlo decided, options rejected, who decided.]

## Upstream submission checklist (from local prep scaffold, all unticked)
- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-24-security-review-before-any-user/NOTES.md`
- [ ] `security-review.md` has a threat model that covers the messaging channel (forged webhook, number takeover, malicious receipt, approval by chat), findings in all five areas, and a human review of sign-in, secrets and dat
- [ ] Every finding is fixed with a test or accepted in writing with a reason and a date
- [ ] A Promptfoo red-team run against the worker and the connector, its failures recorded as findings, and a passing rerun
- [ ] `privacy-notice.md` and `pilot-terms.md` are written, with the note that a lawyer should read them
- [ ] `npm audit` shows no unaccepted high or critical vulnerability
- [ ] Tenant isolation: the cross-tenant tests from steps 20 and 21 still pass, and none of the findings leaves a way across
- [ ] Defence 3 recorded and linked at the top of `NOTES.md`; a second AI reviewed the code without Claude's grades

## Carlo approval
- [ ] Approved as edited / [ ] Rejected and rewritten / [ ] Step not done yet — draft stays unused
- Carlo initials + date: __________
