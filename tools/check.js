const {buildSpec,blocker,poseBoxes,hit}=require('./spec.js');
const s=buildSpec();s.els.forEach(e=>e.open=0);
console.log('parts',s.parts.length,'elements',s.els.length);
// closed poses must not intersect fixed parts
let bad=0;s.els.forEach((e,i)=>{const bx=poseBoxes(e,0,s.parts,i);s.parts.forEach(p=>{if(p.e===undefined&&p.m!=='led')bx.forEach(b=>{if(hit(b,p.b,.002)){bad++;console.log('CLOSED overlap',e.lab,p.m,p.b)}})})});
console.log('closed overlaps',bad);
s.els.forEach((e,i)=>{const r=blocker(s,i);const bx=poseBoxes(e,1,s.parts,i);const u=bx.reduce((a,b)=>a.map((v,k)=>k<3?Math.min(v,b[k]):Math.max(v,b[k])));
 console.log(e.lab.padEnd(10),e.type,e.type==='drawer'?'travel '+e.travel:'ang '+(e.ang*57.3|0)+' sgn '+e.sgn+' hinge '+e.hinge,'| open bbox',u.map(v=>v.toFixed(2)).join(','),'|',r?'BLOCKED by '+r:'free alone')});
console.log('--- pairs (second blocked while first open) ---');
s.els.forEach((a,i)=>s.els.forEach((b,j)=>{if(i>=j)return;s.els.forEach(e=>e.open=0);a.open=1;const r1=blocker(s,j);s.els.forEach(e=>e.open=0);b.open=1;const r2=blocker(s,i);if(r1||r2)console.log(a.lab,'<->',b.lab,'conflict')}));
