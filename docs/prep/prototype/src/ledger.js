// Ledger Desk synthetic prototype core. Pure functions, no I/O, no network,
// no auto-send / auto-charge path anywhere. Human approval is mandatory.
export function validateEntry(e){
  const flags=[];
  if(!e || typeof e!=="object") return ["not-an-object"];
  if(!e.id) flags.push("missing-id");
  if(e.amountPkr===null || e.amountPkr===undefined) flags.push("missing-amount");
  else if(!Number.isFinite(e.amountPkr) || e.amountPkr<=0) flags.push("invalid-amount");
  if(!/^\d{4}-\d{2}-\d{2}$/.test(e.date||"")) flags.push("ambiguous-date");
  if(!["income","expense"].includes(e.kind)) flags.push("invalid-kind");
  if(e.confidence==="low") flags.push("low-confidence");
  if(!e.source) flags.push("missing-source");
  return flags;
}
export function findDuplicates(entries){
  const seen=new Map(), dups=[];
  for(const e of entries){
    const key=[e.date,e.kind,e.category,e.amountPkr].join("|");
    if(seen.has(key)) dups.push({id:e.id,duplicateOf:seen.get(key)});
    else seen.set(key,e.id);
  }
  return dups;
}
export function reviewQueue(entries){
  const dups=new Set(findDuplicates(entries).map(d=>d.id));
  return entries.map(e=>{
    const flags=validateEntry(e);
    if(dups.has(e.id)) flags.push("possible-duplicate");
    return {...e,flags,status:flags.length?"needs-human":"ready-for-approval"};
  });
}
export function summarise(approved){
  let income=0, expense=0; const byCategory={};
  for(const e of approved){
    if(validateEntry(e).includes("missing-amount")) continue;
    if(e.kind==="income") income+=e.amountPkr; else if(e.kind==="expense") expense+=e.amountPkr;
    byCategory[e.category]=(byCategory[e.category]||0)+(e.kind==="income"?e.amountPkr:-e.amountPkr);
  }
  return {incomePkr:income,expensePkr:expense,netPkr:income-expense,byCategory,count:approved.length};
}
// State machine: pending -> approved | rejected. Approved entries are immutable;
// undo appends a reversal log entry instead of deleting history.
export function createLedger(entries){
  const queue=reviewQueue(entries).map(e=>({...e,decision:"pending"}));
  const log=[];
  const find=id=>queue.find(e=>e.id===id);
  return {
    queue, log,
    approve(id,actor="human-reviewer"){
      const e=find(id); if(!e) throw new Error("unknown id "+id);
      if(e.decision!=="pending") throw new Error("already decided "+id);
      if(e.flags.length) throw new Error("cannot approve flagged entry "+id+": "+e.flags.join(","));
      e.decision="approved"; log.push({seq:log.length+1,action:"approve",id,actor}); return e;
    },
    reject(id,actor="human-reviewer",reason=""){
      const e=find(id); if(!e) throw new Error("unknown id "+id);
      if(e.decision!=="pending") throw new Error("already decided "+id);
      e.decision="rejected"; log.push({seq:log.length+1,action:"reject",id,actor,reason}); return e;
    },
    undoApproval(id,actor="human-reviewer"){
      const e=find(id); if(!e||e.decision!=="approved") throw new Error("not approved "+id);
      e.decision="pending"; log.push({seq:log.length+1,action:"undo-approval",id,actor}); return e;
    },
    approved(){ return queue.filter(e=>e.decision==="approved"); },
    monthlyClose(){ return summarise(this.approved()); },
    // "Ask the books": deterministic keyword total over APPROVED entries only.
    askBooks(question){
      const q=String(question||"").toLowerCase();
      const cats=[...new Set(queue.map(e=>e.category))];
      const cat=cats.find(c=>q.includes(c));
      const pool=this.approved().filter(e=>!cat||e.category===cat);
      const s=summarise(pool);
      return {question,category:cat||"all",...s,basis:"approved synthetic entries only"};
    }
  };
}
