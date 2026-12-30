> **DRAFT SCRIPT FOR CARLO TO RECORD** — first-person speaking draft. Fill every [CARLO: ...] / bracket from your real work, edit into your own words, then record in your own voice.

# Defence script draft — Step 24: Security Review Before Any User

> **DRAFT FOR CARLO APPROVE/EDIT — PREP ONLY, NOT GRADED EVIDENCE.**
> Written 2026-12-30 before this work was done. Do not submit, tag, or present as evidence. Carlo must do the real work, replace every bracket, delete anything untrue, and rewrite in his own words. Zero interviews, pilot users, scores, payments and defences exist at draft time.

Type: build milestone. Goal: Show it running, one job, one isolation/approval decision and the test that proves it.
Length: up to 5 minutes. Carlo records in his OWN voice. No voice clone, no AI voice.

## Ready-to-record rules (read before recording)
- This is a rehearsal draft, not a text to read word-for-word. Upstream expects Carlo talking through his own work. Rewrite each segment in your own words, then record from cue headings only.
- Replace every bracket with a real number/file/date from your NOTES.md, or delete the line. Never invent a user, score, cost or result to fill a bracket.
- Show only synthetic or consenting-customer data. Hide secrets, tokens, personal details and other tenants.
- Demo runs today before recording; dated backup screenshots ready; link opens without sign-in; link placed at top of the real step NOTES.md.
- Rehearse once aloud with a timer. If over time, cut detail, never speed-read.

## Script draft (approve / edit every line)

### 0:00-0:40 Opening
"Assalamualaikum, I am Mohammed Ibrahim Memon. Defence 3, Step 24 security review. No real user touches this until the findings I show are fixed and retested."

### 0:40-1:40 Live run
"Here is the worker on synthetic tenant data: [job, result]. Now the same request as the wrong tenant: [show refusal]. Now a side effect without approval: [show blocked]."

### 1:40-2:50 One job traced
"Trace: identity from sign-in [ ], tenant wall in code [file], approval check [file], audit event [ ], result [ ]. The model never supplies the tenant; code derives it."

### 2:50-3:50 Findings
"My review found [real findings by severity]. I fixed [fix] and retested the exact path: [test name/result]. Open risk I accept or must close before users: [risk]."

### 3:50-4:40 My decision
"I chose [control] over [rejected option] because [trade-off]. The AI proposed [proposal]; I refused or changed it because [security reason]."

### 4:40-5:00 Close
"Evidence: security review [link], tests [link], no secrets or customer data in git. Thank you."

## Likely grader questions — prepare, do not script answers word-for-word
- How could a prompt bypass approval? [CARLO: prepare a 30-second answer from real evidence]
- Where are secrets stored and rotated? [CARLO: prepare a 30-second answer from real evidence]
- What did you not test? [CARLO: prepare a 30-second answer from real evidence]

## Recording checklist
- [ ] Real evidence linked in NOTES.md; every bracket above replaced or deleted
- [ ] Own voice, face/screen as upstream requires, quiet room, timer visible
- [ ] Demo + backup screenshots tested today; no secret/personal data on screen
- [ ] Recording link opens without sign-in; placed at top of step NOTES.md
- [ ] Carlo approval: approved as edited / rejected and rewritten — initials + date: __________
