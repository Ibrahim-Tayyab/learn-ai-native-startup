# Step 34: Every Client, Every Release: Connector Evals and Cross-Client Tests — reflection draft

> **DRAFT FOR CARLO APPROVE/EDIT — PREP ONLY, NOT GRADED EVIDENCE.**
> Written 2026-12-30 before this work was done. Do not submit, tag, or present as evidence. Carlo must do the real work, replace every bracket, delete anything untrue, and rewrite in his own words. Zero interviews, pilot users, scores, payments and defences exist at draft time.

Phase: Launch (28-42).

## How Carlo uses this draft
1. Do the step first, in the fork, with real evidence. This draft was written before the work and proves nothing.
2. Approve / edit / reject each line below. If a sentence is not true for you, delete it and write what actually happened.
3. Paste only the final three reflection lines (your own words) at the end of the real `NOTES.md` for this step. Keep this draft in `prep-muse/` only.

## Draft reflection (three lines, to rewrite after the step)
- **What I learned:** I learned that every client and release needs the same evals, because a fix for one tenant can break another silently. [CARLO: add the specific example from your work that taught you this, or replace the sentence.]
- **What was hard and how I got past it:** The hard part was building cross-client tests that use synthetic tenants without touching real data. [CARLO: write what you actually did, what failed first, and link the evidence: [eval results per release, cross-client tests].]
- **What I will learn next on my own:** Next I will gate releases on the full connector and isolation suite. [CARLO: name the resource, exercise or test and the date you will do it.]

## Evidence that must exist before this reflection can be used
- [eval results per release, cross-client tests] — currently: **does not exist yet (prep draft, 2026-12-30).**
- Practice questions: score [CARLO fills after answering solo, before opening answers] / missed domains [CARLO fills]. No score is claimed here.
- Decision log: [link the real entry where Carlo decided, options rejected, who decided.]

## Upstream submission checklist (from local prep scaffold, all unticked)
- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-34-every-client-every-release/NOTES.md`
- [ ] An eval set of at least forty requests covering tools, screens and confirmations, run automatically through the Claude API's MCP connector, with its latest score in `NOTES.md`
- [ ] A client matrix for Claude on the web, Claude Desktop and ChatGPT, with fallbacks and a manual pass (`claude.png`, `claude-desktop.png`, `chatgpt.png`)
- [ ] A CI gate that blocks a production deploy when tests fail, `ksor build` fails or the eval score drops, shown working once with a deliberate break
- [ ] A weekly scheduled eval run against production with a test company
- [ ] `venture/product/docs/VERIFICATION.md` covers all four levels of [verification](../docs/agentic-app-verification.md) for the commit you tag: what ran, the result and the evidence for each, with your oracle (answers from
- [ ] Tenant isolation: the eval set includes requests for another company's data, and every one is refused
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently

## Carlo approval
- [ ] Approved as edited / [ ] Rejected and rewritten / [ ] Step not done yet — draft stays unused
- Carlo initials + date: __________
