# Deployment runbook — NOT deployed in prep (2026-12-30)
## Why no cloud deployment in this polish phase
The existing Cloudflare connector doc (`custom.cloudflare`) documents only
token `verify` and account read helpers; it does not document a Worker
script-upload operation. Per task rule (deploy only if connector docs allow
a free Worker without spend/secrets), prep stops at local test + this
runbook. Token verify did succeed (active) on 2026-12-30, but that alone is
not a documented deploy path, and Mohammed Ibrahim Memon has not yet chosen venture/budget
or set spend limits (CARLO-INPUTS). **No deployment URL exists.**
## Free-tier deploy Mohammed Ibrahim Memon can run later (own account, ~10 min)
Prereqs: venture A/B/C chosen, monthly budget cap set, Cloudflare account
with Workers free plan + spend/alert limits, Wrangler installed.
```bash
cd docs/prep/prototype
cp wrangler.toml.example wrangler.toml   # name: ledger-desk-synthetic-demo
npm test                                  # must stay 9/9
npx wrangler login                        # Mohammed Ibrahim Memon's own account, browser auth
npx wrangler deploy                       # free workers.dev subdomain
curl https://ledger-desk-synthetic-demo.<your-subdomain>.workers.dev/health
# expect: {"ok":true,"label":"SYNTHETIC DEMO ...","evidence":false}
```
Rules: no secrets/bindings for the synthetic demo; never put real customer
data, names, phones, or books on it; keep the SYNTHETIC banner; delete the
Worker (`npx wrangler delete`) when the prop has served its sessions.
Real pilot deployment is a later graded step with its own security review
(step 24) — this runbook is not that.
