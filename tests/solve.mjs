import {LEVELS,mirror,reset,step,commit,eq,key,score} from '../dist/engine.mjs';
const dirs=['up','right','down','left','wait'];
function pathTo(l,s,goal){
 let q=[{s,actions:[]}],seen=new Set([key(s.p)]);
 for(let i=0;i<q.length;i++){const n=q[i];if(eq(n.s.p,goal))return n;
 for(let d of dirs.slice(0,4)){let k=step(l,n.s,d);if(k===n.s||seen.has(key(k.p)))continue;seen.add(key(k.p));q.push({s:k,actions:[...n.actions,d]})}}
}
function solve(l,rec){
 let q=[{s:commit(l,rec),actions:[]}],seen=new Set();
 for(let i=0;i<q.length;i++){const n=q[i];if(n.s.won)return n;if(n.s.tick>75||n.s.failed)continue;
 for(let d of dirs){let k=step(l,n.s,d);if(k===n.s||k.failed)continue;let tick=k.tick<rec.record.length+10?k.tick:rec.record.length+10+k.tick%3;
 let sig=key(k.p)+'|'+tick+'|'+k.shards.slice().sort().join(';');if(seen.has(sig))continue;seen.add(sig);q.push({s:k,actions:[...n.actions,d]})}}
}
let fails=0;
for(let L of LEVELS)for(let fx of [false,true])for(let fy of [false,true]){
 const l=mirror(L,fx,fy);let s=reset(l),actions=[],good=true;
 for(let p of l.plates){let n=pathTo(l,s,p);if(!n){good=false;break}s=n.s;actions.push(...n.actions)}
 let result=good?solve(l,s):null;
 if(!result){console.error('UNSOLVED',l.name,fx,fy,actions.join(' '));fails++}else if(!fx&&!fy)console.log('SOLVED',l.name,score(result.s),'rec:',actions.join(','),'run:',result.actions.join(','));
}
if(fails)process.exitCode=1;else console.log('All six chambers and 18 mirrored variants solved.');
