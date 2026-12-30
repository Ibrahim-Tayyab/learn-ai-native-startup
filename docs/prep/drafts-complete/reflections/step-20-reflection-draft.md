# Step 20: The Customer Door — reflection draft

> **DRAFT FOR CARLO APPROVE/EDIT — PREP ONLY, NOT GRADED EVIDENCE.**
> Written 2026-12-30 before this work was done. Do not submit, tag, or present as evidence. Carlo must do the real work, replace every bracket, delete anything untrue, and rewrite in his own words. Zero interviews, pilot users, scores, payments and defences exist at draft time.

Phase: MVP (16-27).

## How Carlo uses this draft
1. Do the step first, in the fork, with real evidence. This draft was written before the work and proves nothing.
2. Approve / edit / reject each line below. If a sentence is not true for you, delete it and write what actually happened.
3. Paste only the final three reflection lines (your own words) at the end of the real `NOTES.md` for this step. Keep this draft in `docs/prep/` only.

## Draft reflection (three lines, to rewrite after the step)
- **What I learned:** I learned that the customer door is where trust is won: clear entry, identity, consent and a first result without exposing other tenants. [CARLO: add the specific example from your work that taught you this, or replace the sentence.]
- **What was hard and how I got past it:** The hard part was making onboarding simple without weakening who can see or approve what. [CARLO: write what you actually did, what failed first, and link the evidence: [onboarding run, consent/identity checks].]
- **What I will learn next on my own:** Next I will watch a real user enter unaided and fix the first point of confusion. [CARLO: name the resource, exercise or test and the date you will do it.]

## Evidence that must exist before this reflection can be used
- [onboarding run, consent/identity checks] — currently: **does not exist yet (prep draft, 2026-12-30).**
- Practice questions: score [CARLO fills after answering solo, before opening answers] / missed domains [CARLO fills]. No score is claimed here.
- Decision log: [link the real entry where Carlo decided, options rejected, who decided.]

## Upstream submission checklist (from local prep scaffold, all unticked)
- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-20-the-customer-door/NOTES.md`
- [ ] Better Auth with the organization plugin, with roles owner, reviewer and viewer and invitations
- [ ] The governed door (DSoR) takes the person, company and role only from the tenant module, with a test that a command naming another company is refused
- [ ] One tenant module resolves the company from the session; no route, tool or prompt takes a company ID
- [ ] Every tool and process start checks the role in code
- [ ] A WhatsApp (or other messaging) channel where a linked number acts only as its member, in that member's company and role, with tests for a bad signature, an unlinked number, a duplicate delivery and an approval attempted
- [ ] Tenant isolation: a document or request that names another company is refused, and a test proves it; a member of one company can't reach another's work through any route
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently

## Carlo approval
- [ ] Approved as edited / [ ] Rejected and rewritten / [ ] Step not done yet — draft stays unused
- Carlo initials + date: __________
