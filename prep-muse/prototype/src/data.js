// SYNTHETIC DEMO ONLY. Every name/number below is invented for a step-14 prop.
// Never copy into evidence, NOTES, pricing claims, or a pilot report.
export const TENANT_LABEL = "SYNTHETIC DEMO — Example Traders (invented)";
export const SYNTHETIC_ENTRIES = [
  {id:"S01",date:"2026-12-01",kind:"income",category:"sales",description:"Counter sales (synthetic)",amountPkr:45000,source:"typed message",confidence:"high"},
  {id:"S02",date:"2026-12-02",kind:"expense",category:"rent",description:"Shop rent share (synthetic)",amountPkr:30000,source:"photo of receipt",confidence:"high"},
  {id:"S03",date:"2026-12-03",kind:"income",category:"sales",description:"Counter sales (synthetic)",amountPkr:38500,source:"typed message",confidence:"high"},
  {id:"S04",date:"2026-12-04",kind:"expense",category:"stock",description:"Stock purchase (synthetic)",amountPkr:52000,source:"photo of invoice",confidence:"medium"},
  {id:"S05",date:"2026-12-05",kind:"expense",category:"utilities",description:"Electricity (synthetic)",amountPkr:8400,source:"typed message",confidence:"high"},
  {id:"S06",date:"2026-12-06",kind:"income",category:"sales",description:"Counter sales (synthetic)",amountPkr:41000,source:"typed message",confidence:"high"},
  {id:"S07",date:"2026-12-07",kind:"expense",category:"transport",description:"Delivery fuel (synthetic)",amountPkr:3600,source:"voice note transcript",confidence:"medium"},
  {id:"S08",date:"2026-12-08",kind:"income",category:"other",description:"Scrap sale (synthetic)",amountPkr:2500,source:"typed message",confidence:"high"},
  {id:"S09",date:"2026-12-09",kind:"expense",category:"stock",description:"Stock purchase (synthetic)",amountPkr:27500,source:"photo of invoice",confidence:"high"},
  {id:"S10",date:"2026-12-10",kind:"expense",category:"wages",description:"Helper wages (synthetic)",amountPkr:18000,source:"typed message",confidence:"high"},
  {id:"S11",date:"2026-12-11",kind:"income",category:"sales",description:"Counter sales (synthetic)",amountPkr:47250,source:"typed message",confidence:"high"},
  {id:"S12",date:"2026-12-12",kind:"expense",category:"misc",description:"Packing material (synthetic)",amountPkr:1950,source:"photo of receipt",confidence:"medium"},
];
// Deliberate problem cases the review queue must flag, never auto-post.
export const PROBLEM_CASES = [
  {id:"P01",date:"2026-12-13",kind:"expense",category:"stock",description:"Unreadable photo (synthetic)",amountPkr:null,source:"photo (unreadable)",confidence:"low"},
  {id:"P02",date:"2026-12-03",kind:"income",category:"sales",description:"Counter sales duplicate? (synthetic)",amountPkr:38500,source:"typed message (repeat)",confidence:"low"},
  {id:"P03",date:"03/04/2026",kind:"expense",category:"misc",description:"Ambiguous date, conflicting amount 500 vs 5000 (synthetic)",amountPkr:500,source:"typed message",confidence:"low"},
];
