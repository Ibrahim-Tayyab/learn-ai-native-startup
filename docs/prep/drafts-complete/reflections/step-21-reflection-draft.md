# Step 21: Your Product as an MCP Connector — reflection draft

> **DRAFT FOR CARLO APPROVE/EDIT — PREP ONLY, NOT GRADED EVIDENCE.**
> Written 2026-12-30 before this work was done. Do not submit, tag, or present as evidence. Carlo must do the real work, replace every bracket, delete anything untrue, and rewrite in his own words. Zero interviews, pilot users, scores, payments and defences exist at draft time.

Phase: MVP (16-27).

## How Carlo uses this draft
1. Do the step first, in the fork, with real evidence. This draft was written before the work and proves nothing.
2. Approve / edit / reject each line below. If a sentence is not true for you, delete it and write what actually happened.
3. Paste only the final three reflection lines (your own words) at the end of the real `NOTES.md` for this step. Keep this draft in `docs/prep/` only.

## Draft reflection (three lines, to rewrite after the step)
- **What I learned:** I learned that an MCP connector turns the product into tools other AI apps can call, so tool names, schemas and permissions become the product surface. [CARLO: add the specific example from your work that taught you this, or replace the sentence.]
- **What was hard and how I got past it:** The hard part was designing tools narrow enough to be safe but complete enough to finish the job. [CARLO: write what you actually did, what failed first, and link the evidence: [connector tool list, schema and permission tests].]
- **What I will learn next on my own:** Next I will test each tool with a wrong-tenant and a missing-approval case. [CARLO: name the resource, exercise or test and the date you will do it.]

## Evidence that must exist before this reflection can be used
- [connector tool list, schema and permission tests] — currently: **does not exist yet (prep draft, 2026-12-30).**
- Practice questions: score [CARLO fills after answering solo, before opening answers] / missed domains [CARLO fills]. No score is claimed here.
- Decision log: [link the real entry where Carlo decided, options rejected, who decided.]

## Upstream submission checklist (from local prep scaffold, all unticked)
- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-21-your-product-as-an-mcp-connector/NOTES.md`
- [ ] A stateless MCP server at `/mcp` built with `createMcpHandler`, signed in through Better Auth, working in the MCP Inspector, Claude and ChatGPT (`claude.png`, `chatgpt.png`)
- [ ] The MCP tools come from the same shared tool layer as the worker, with a test that both use the same definitions
- [ ] Every tool has a description written for the model, a tight schema, structured output and correct annotations
- [ ] Financial questions are answered by typed queries computed in code, never by the model's arithmetic, each answer citing its period, its as-of date and its entries, with a test that totals match the ledger and one that a
- [ ] The role is checked in code on every tool call; a record that tells the model what to do is treated as data, with a test
- [ ] The tool-selection eval of twenty requests shows the model picks the right tool, with its score in `NOTES.md`
- [ ] Tenant isolation: a person from one company, connected through Claude, can't reach another company's work through any tool or resource, with a test

## Carlo approval
- [ ] Approved as edited / [ ] Rejected and rewritten / [ ] Step not done yet — draft stays unused
- Carlo initials + date: __________
