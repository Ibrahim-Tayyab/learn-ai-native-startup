# Step 38: Generative UI: The Screen Your Customer Asks For — reflection draft

> **DRAFT FOR CARLO APPROVE/EDIT — PREP ONLY, NOT GRADED EVIDENCE.**
> Written 2026-12-30 before this work was done. Do not submit, tag, or present as evidence. Carlo must do the real work, replace every bracket, delete anything untrue, and rewrite in his own words. Zero interviews, pilot users, scores, payments and defences exist at draft time.

Phase: Launch (28-42).

## How Carlo uses this draft
1. Do the step first, in the fork, with real evidence. This draft was written before the work and proves nothing.
2. Approve / edit / reject each line below. If a sentence is not true for you, delete it and write what actually happened.
3. Paste only the final three reflection lines (your own words) at the end of the real `NOTES.md` for this step. Keep this draft in `prep-muse/` only.

## Draft reflection (three lines, to rewrite after the step)
- **What I learned:** I learned that generated UI is useful when it renders approved data and actions, not when it invents a new workflow each time. [CARLO: add the specific example from your work that taught you this, or replace the sentence.]
- **What was hard and how I got past it:** The hard part was constraining components and actions so a screen cannot bypass approvals. [CARLO: write what you actually did, what failed first, and link the evidence: [UI examples, permission tests].]
- **What I will learn next on my own:** Next I will test generated screens against the same permission cases as fixed UI. [CARLO: name the resource, exercise or test and the date you will do it.]

## Evidence that must exist before this reflection can be used
- [UI examples, permission tests] — currently: **does not exist yet (prep draft, 2026-12-30).**
- Practice questions: score [CARLO fills after answering solo, before opening answers] / missed domains [CARLO fills]. No score is claimed here.
- Decision log: [link the real entry where Carlo decided, options rejected, who decided.]

## Upstream submission checklist (from local prep scaffold, all unticked)
- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-38-generative-ui/NOTES.md`
- [ ] A library of approved parts and a `show_dashboard` tool built with the standard MCP Apps API, working in Claude and ChatGPT (`claude.png`, `chatgpt.png`)
- [ ] The model chooses only approved parts and data queries; the server fetches every value as the signed-in person, with tests
- [ ] Every screen has a complete text answer (`text.png`), customer data is never run as page code, and payloads stay within budget
- [ ] Every part passes the accessibility tests (keyboard only, focus, screen-reader labels, announced changes, accessible confirmations) and renders at a phone's width
- [ ] Screens link to the step 22 review screen and show step 23 task status
- [ ] The intent eval of twenty requests, with its score in `NOTES.md`, and its intents added to the step 34 eval set
- [ ] Tenant isolation: a comparison or status board never shows another company's figures, with a test

## Carlo approval
- [ ] Approved as edited / [ ] Rejected and rewritten / [ ] Step not done yet — draft stays unused
- Carlo initials + date: __________
