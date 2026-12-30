import { SYNTHETIC_ENTRIES, PROBLEM_CASES } from "./src/data.js";
import { createLedger } from "./src/ledger.js";
const ledger=createLedger([...SYNTHETIC_ENTRIES,...PROBLEM_CASES]);
const fmt=n=>n==null?"—":"Rs "+n.toLocaleString("en-PK");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function render(){
  document.querySelector("#intake").innerHTML=ledger.queue.map(e=>
    `<div class="row"><span><b>${e.id}</b> ${esc(e.description)}<br><span class="muted">${e.date} · ${e.kind}/${e.category} · source: ${esc(e.source)} · confidence: ${e.confidence}</span></span><b>${fmt(e.amountPkr)}</b></div>`).join("");
  document.querySelector("#queue").innerHTML=ledger.queue.map(e=>
    `<div class="row"><span><b>${e.id}</b> ${fmt(e.amountPkr)} ${e.flags.length?`<span class="flag">⚠ ${e.flags.join(", ")}</span>`:'<span class="ok">ready</span>'} <span class="muted">${e.decision}</span></span>
     <span><button data-approve="${e.id}" ${e.flags.length||e.decision!=="pending"?"disabled":""}>Approve</button>
     <button data-reject="${e.id}" ${e.decision!=="pending"?"disabled":""}>Reject</button></span></div>`).join("");
  const c=ledger.monthlyClose();
  document.querySelector("#close").innerHTML=`Approved: <b>${c.count}</b> · Income <b>${fmt(c.incomePkr)}</b> · Expense <b>${fmt(c.expensePkr)}</b> · Net <b>${fmt(c.netPkr)}</b> <span class="muted">(synthetic, hand-checkable)</span>`;
  document.querySelector("#log").innerHTML=ledger.log.map(l=>`<li>#${l.seq} ${l.action} ${l.id} by ${esc(l.actor)}</li>`).join("")||"<li class='muted'>No decisions yet.</li>";
  document.querySelectorAll("[data-approve]").forEach(b=>b.onclick=()=>{ledger.approve(b.dataset.approve);render();});
  document.querySelectorAll("[data-reject]").forEach(b=>b.onclick=()=>{ledger.reject(b.dataset.reject);render();});
}
document.querySelector("#ask").onclick=()=>{
  document.querySelector("#answer").textContent=JSON.stringify(ledger.askBooks(document.querySelector("#q").value),null,2);
};
let ur=false;
document.querySelector("#lang").onclick=e=>{ur=!ur;
  document.querySelectorAll("[data-en]").forEach(el=>el.textContent=ur?el.dataset.ur:el.dataset.en);
  e.target.textContent=ur?"English labels":"Roman Urdu labels";};
render();
