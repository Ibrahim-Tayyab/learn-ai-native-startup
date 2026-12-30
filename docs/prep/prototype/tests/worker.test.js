import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/worker.js";
test("worker /health declares synthetic, not evidence",async()=>{
  const r=await worker.fetch(new Request("https://example.invalid/health"));
  const j=await r.json(); assert.equal(j.ok,true); assert.equal(j.evidence,false);
  assert.match(j.label,/SYNTHETIC DEMO/);
});
test("worker review queue flags all 3 problem cases",async()=>{
  const r=await worker.fetch(new Request("https://example.invalid/api/review-queue"));
  const j=await r.json(); assert.equal(j.queue.length,15);
  assert.equal(j.queue.filter(e=>e.status==="needs-human").length,3);
});
