# Step 32: Search by Meaning: Answers That Cite or Abstain — reflection draft

> **DRAFT FOR CARLO APPROVE/EDIT — PREP ONLY, NOT GRADED EVIDENCE.**
> Written 2026-12-30 before this work was done. Do not submit, tag, or present as evidence. Carlo must do the real work, replace every bracket, delete anything untrue, and rewrite in his own words. Zero interviews, pilot users, scores, payments and defences exist at draft time.

Phase: Launch (28-42).

## How Carlo uses this draft
1. Do the step first, in the fork, with real evidence. This draft was written before the work and proves nothing.
2. Approve / edit / reject each line below. If a sentence is not true for you, delete it and write what actually happened.
3. Paste only the final three reflection lines (your own words) at the end of the real `NOTES.md` for this step. Keep this draft in `prep-muse/` only.

## Draft reflection (three lines, to rewrite after the step)
- **What I learned:** I learned that retrieval is trustworthy only when answers cite their source or abstain instead of filling gaps fluently. [CARLO: add the specific example from your work that taught you this, or replace the sentence.]
- **What was hard and how I got past it:** The hard part was testing questions the corpus cannot answer, not only ones it can. [CARLO: write what you actually did, what failed first, and link the evidence: [retrieval eval, citation/abstention examples].]
- **What I will learn next on my own:** Next I will add abstention cases to the eval set and track false confidence. [CARLO: name the resource, exercise or test and the date you will do it.]

## Evidence that must exist before this reflection can be used
- [retrieval eval, citation/abstention examples] — currently: **does not exist yet (prep draft, 2026-12-30).**
- Practice questions: score [CARLO fills after answering solo, before opening answers] / missed domains [CARLO fills]. No score is claimed here.
- Decision log: [link the real entry where Carlo decided, options rejected, who decided.]

## Upstream submission checklist (from local prep scaffold, all unticked)
- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-32-search-by-meaning/NOTES.md`
- [ ] Passages and embeddings in Neon with pgvector, under forced row-level security
- [ ] A `search_documents` tool that cites document and line, and abstains below a threshold, working in Claude and ChatGPT (`claude.png`, `chatgpt.png`)
- [ ] A retrieval question set of at least twenty questions runs in CI and fails the build below your targets, with the scores in `NOTES.md`
- [ ] Documents pass through your step 31 privacy module before they are embedded, and the search index is in the canary suite
- [ ] Tenant isolation: a search never returns another company's passage, even the closest one, with a test
- [ ] Your expert's approved rules are searched from what ksor admitted, cited with document and version, and a draft is never found
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently

## Carlo approval
- [ ] Approved as edited / [ ] Rejected and rewritten / [ ] Step not done yet — draft stays unused
- Carlo initials + date: __________
