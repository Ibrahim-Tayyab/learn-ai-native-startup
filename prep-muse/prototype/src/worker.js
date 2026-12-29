// Cloudflare Worker entry for the SYNTHETIC demo (see docs/DEPLOYMENT-RUNBOOK.md).
// No secrets, no bindings, no real data. Not deployed by prep; Carlo deploys
// only after choosing venture/budget and setting spend limits.
import { SYNTHETIC_ENTRIES, PROBLEM_CASES, TENANT_LABEL } from "./data.js";
import { createLedger } from "./ledger.js";
export default {
  async fetch(request){
    const url=new URL(request.url);
    const ledger=createLedger([...SYNTHETIC_ENTRIES,...PROBLEM_CASES]);
    if(url.pathname==="/health") return Response.json({ok:true,label:TENANT_LABEL,evidence:false});
    if(url.pathname==="/api/review-queue") return Response.json({label:TENANT_LABEL,queue:ledger.queue});
    if(url.pathname==="/api/ask"){ return Response.json(ledger.askBooks(url.searchParams.get("q")||"")); }
    return new Response("Ledger Desk SYNTHETIC DEMO — invented data, not evidence. See /health and /api/review-queue",{headers:{"content-type":"text/plain"}});
  }
};
