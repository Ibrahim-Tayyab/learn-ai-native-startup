import test from "node:test";
import assert from "node:assert/strict";
import { SYNTHETIC_ENTRIES, PROBLEM_CASES } from "../src/data.js";
import { validateEntry, findDuplicates, reviewQueue, summarise, createLedger } from "../src/ledger.js";

test("synthetic dataset shape: 12 clean + 3 problem cases, all invented",()=>{
  assert.equal(SYNTHETIC_ENTRIES.length,12);
  assert.equal(PROBLEM_CASES.length,3);
  for(const e of SYNTHETIC_ENTRIES) assert.deepEqual(validateEntry(e),[],e.id);
});
test("hand-checkable totals: income 174250, expense 141450, net 32800 PKR (synthetic)",()=>{
  const s=summarise(SYNTHETIC_ENTRIES);
  assert.equal(s.incomePkr,174250); assert.equal(s.expensePkr,141450); assert.equal(s.netPkr,32800);
  assert.equal(s.byCategory.sales,171750); assert.equal(s.byCategory.stock,-79500);
});
test("problem cases are flagged, never ready: missing amount, duplicate, ambiguous date",()=>{
  const q=reviewQueue([...SYNTHETIC_ENTRIES,...PROBLEM_CASES]);
  const byId=Object.fromEntries(q.map(e=>[e.id,e]));
  assert.ok(byId.P01.flags.includes("missing-amount"));
  assert.ok(byId.P02.flags.includes("possible-duplicate"));
  assert.ok(byId.P03.flags.includes("ambiguous-date"));
  for(const id of ["P01","P02","P03"]) assert.equal(byId[id].status,"needs-human");
  assert.deepEqual(findDuplicates([...SYNTHETIC_ENTRIES,...PROBLEM_CASES]),[{id:"P02",duplicateOf:"S03"}]);
});
test("approval gate: flagged entries cannot be approved; clean ones can, once",()=>{
  const l=createLedger([...SYNTHETIC_ENTRIES,...PROBLEM_CASES]);
  assert.throws(()=>l.approve("P01"),/cannot approve flagged/);
  l.approve("S01"); assert.throws(()=>l.approve("S01"),/already decided/);
  assert.equal(l.approved().length,1);
});
test("reject + undo are append-only log actions, history is never deleted",()=>{
  const l=createLedger(SYNTHETIC_ENTRIES);
  l.approve("S01"); l.undoApproval("S01"); l.reject("S02","human-reviewer","synthetic test");
  assert.deepEqual(l.log.map(x=>x.action),["approve","undo-approval","reject"]);
  assert.deepEqual(l.log.map(x=>x.seq),[1,2,3]);
  assert.equal(l.approved().length,0);
});
test("monthly close + ask-the-books use APPROVED entries only",()=>{
  const l=createLedger(SYNTHETIC_ENTRIES);
  for(const e of SYNTHETIC_ENTRIES) l.approve(e.id);
  assert.equal(l.monthlyClose().netPkr,32800);
  const a=l.askBooks("how much stock did we buy?");
  assert.equal(a.category,"stock"); assert.equal(a.expensePkr,79500); assert.equal(a.count,2);
  const l2=createLedger(SYNTHETIC_ENTRIES);
  assert.equal(l2.askBooks("sales").incomePkr,0); // nothing approved yet
});
test("invalid amounts/kinds are refused by validation",()=>{
  assert.ok(validateEntry({id:"X",date:"2026-12-01",kind:"income",amountPkr:-5,source:"t",confidence:"high"}).includes("invalid-amount"));
  assert.ok(validateEntry({id:"X",date:"2026-12-01",kind:"gift",amountPkr:5,source:"t",confidence:"high"}).includes("invalid-kind"));
});
