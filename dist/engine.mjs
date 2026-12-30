export const DIRS={up:[0,-1],right:[1,0],down:[0,1],left:[-1,0],wait:[0,0]};
const pt=(x,y)=>({x,y});
export const eq=(a,b)=>!!a&&!!b&&a.x===b.x&&a.y===b.y;
export const key=p=>p.x+','+p.y;
function level(name,subtitle,w,h,wallDefs,points,plates,gates,shards,hazards=[],par=35){
  const walls=new Set();
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(x===0||y===0||x===w-1||y===h-1)walls.add(x+','+y);
  for(const wall of wallDefs){const [x1,y1,x2,y2]=wall;for(let y=y1;y<=y2;y++)for(let x=x1;x<=x2;x++)walls.add(x+','+y)}
  const start=pt(...points[0]),exit=pt(...points[1]);
  const ps=plates.map(([id,x,y,type,span])=>({id,x,y,type,span:span??5}));
  const gs=gates.map(([id,x,y])=>({id,x,y}));
  for(const g of gs)walls.delete(key(g));
  return {name,subtitle,w,h,walls:[...walls],start,exit,plates:ps,gates:gs,shards:shards.map(x=>pt(...x)),hazards:hazards.map(x=>pt(...x)),par};
}
export const LEVELS=[
 level('First Contact','Your echo can hold a pressure plate indefinitely.',9,7,[[4,1,4,5]],[[1,1],[7,1]],[['A',2,4,'hold']],[['A',4,3]],[[7,4]],[],22),
 level('Parallel Paths','Your echo takes the long route. You take the shortcut.',11,9,[[5,1,5,7],[2,3,3,3],[7,4,8,4]],[[1,1],[9,1]],[['A',3,6,'hold']],[['A',5,2]],[[8,6],[6,2]],[],37),
 level('Memory Circuit','Blue plates remember every visit from the echo.',11,9,[[4,1,4,7],[7,1,7,7]],[[1,1],[9,1]],[['A',3,2,'latch'],['B',2,6,'hold']],[['A',4,3],['B',7,5]],[[5,6],[9,6]],[],37),
 level('Pulse Window','Orange plates open a gate for five turns. Time your crossing.',11,9,[[5,1,5,7],[8,1,8,7],[2,3,3,3]],[[1,1],[9,7]],[['A',3,5,'pulse',5],['B',3,7,'hold']],[['A',5,5],['B',8,6]],[[6,6],[9,3]],[],40),
 level('Beat of Light','Red beams surge every third beat. Wait for a safe moment.',11,9,[[4,1,4,7],[7,1,7,7],[8,5,9,5]],[[1,7],[9,1]],[['A',2,5,'latch'],['B',2,2,'hold']],[['A',4,6],['B',7,3]],[[6,6],[9,3]],[[5,6],[6,3],[8,3]],40),
 level('The Paradox','Plan a recorded pulse, a held plate, and a route through the beams.',13,9,[[4,1,4,7],[8,1,8,7],[10,2,10,6],[2,3,2,4]],[[1,1],[11,7]],[['A',3,5,'pulse',6],['B',3,7,'hold']],[['A',4,5],['B',8,6]],[[6,2],[7,6],[11,1]],[[6,5],[7,3],[9,6],[11,4]],55)
];
export function mirror(l,flipX,flipY){
 const f=p=>({...p,x:flipX?l.w-1-p.x:p.x,y:flipY?l.h-1-p.y:p.y});
 return {...l,start:f(l.start),exit:f(l.exit),walls:l.walls.map(k=>{let [x,y]=k.split(',').map(Number);return key(f({x,y}))}),plates:l.plates.map(f),gates:l.gates.map(f),shards:l.shards.map(f),hazards:l.hazards.map(f)};
}
export function getGateState(level,record,tick,id){
 const plate=level.plates.find(p=>p.id===id);
 if(!plate||tick<0)return false;
 const at=i=>record[Math.min(i,record.length-1)];
 if(plate.type==='hold')return eq(at(tick),plate);
 let begin=plate.type==='pulse'?Math.max(0,tick-plate.span+1):0;
 for(let i=begin;i<=Math.min(tick,record.length-1);i++)if(eq(record[i],plate))return true;
 return false;
}
export function hazardActive(t){return t%3===0;}
export function reset(level){return {mode:'record',p:{...level.start},record:[{...level.start}],tick:0,shards:[],failed:false,won:false,history:[]}}
export function commit(level,s){
 if(s.mode!=='record'||s.record.length<2)return s;
 return {...s,mode:'execute',p:{...level.start},tick:0,shards:[],history:[],failed:false,won:false};
}
export function rewind(s){return {...s,mode:'execute',p:{...s.record[0]},tick:0,shards:[],history:[],failed:false,won:false}}
export function step(l,s,dir){
 if(s.failed||s.won||!DIRS[dir])return s;
 const [dx,dy]=DIRS[dir];
 let p={x:s.p.x+dx,y:s.p.y+dy};
 if(p.x<0||p.y<0||p.x>=l.w||p.y>=l.h||l.walls.includes(key(p)))return s;
 if(s.mode==='record'){
  if(l.gates.some(g=>eq(g,p))||s.record.length>=33)return s;
  return {...s,p,record:[...s.record,p],tick:s.tick+1};
 }
 const next=s.tick+1;
 const gate=l.gates.find(g=>eq(g,p));
 if(gate&&!eq(s.p,p)&&!getGateState(l,s.record,next,gate.id))return s;
 const prev={p:s.p,tick:s.tick,shards:s.shards};
 const shardSet=new Set(s.shards);if(l.shards.some(q=>eq(q,p)))shardSet.add(key(p));
 let shards=[...shardSet],failed=l.hazards.some(q=>eq(q,p))&&hazardActive(next),won=!failed&&eq(p,l.exit)&&shards.length===l.shards.length;
 return {...s,p,tick:next,shards,failed,won,history:[...s.history,prev]};
}
export function undo(s){
 if(s.mode==='record'&&s.record.length>1){const record=s.record.slice(0,-1);return {...s,record,p:record.at(-1),tick:record.length-1}}
 if(s.mode==='execute'&&s.history.length){const last=s.history.at(-1);return {...s,...last,failed:false,won:false,history:s.history.slice(0,-1)}}
 return s;
}
export const echoAt=s=>s.mode==='execute'?s.record[Math.min(s.tick,s.record.length-1)]:null;
export const score=s=>s.record.length-1+s.tick;
