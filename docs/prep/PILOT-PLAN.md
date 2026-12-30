> PREP ONLY (docs/prep/, 2026-12-30) — not graded evidence. See README.md in this folder.

# Pilot plan - REAL USERS ONLY, NO FAKE PILOT

Zero pilot users exist in prep. Steps 26-27 (first users, PMF verdict) need real cycles.

## Recruit
- 3-5 pilot shops/businesses (not only H&H; if H&H pilots, label it related-party honestly).
- Written pilot agreement (redacted copy committed): scope, data permission, duration,
  price or free-with-feedback terms, exit/data-deletion, who approves sends/payments.
- Letter of intent / paid pilot invoice counts as proxy evidence where step allows; verbal promise does not.

## Run
- One narrow job only (the step 17 slice). Human approval before any customer message/payment/posting.
- Tenant isolation from day one: company from sign-in, never model/input; cross-tenant tests in CI.
- Weekly cycle: usage, failures, support asks, time/money saved measured - not guessed.
- Metrics agreed BEFORE start: activation, repeat use, result accepted, willingness to pay/renew, cost per result.
- Kill/adjust criteria written before first user (step 27 verdict: proceed / adjust / go back / park - all can pass honestly).

## Safety
- No customer data in git; synthetic data in tests; secrets in Worker secrets/.dev.vars only.
- Spending limits + billing alerts before first deploy; staging vs prod separated.
- Incident log: every wrong output, near-miss side effect, and fix - evidence, not embarrassment to hide.
