// plays the last stand, injected into the page after bot.js. how: 'stay' holds one side, 'move' goes where the need is.
// buy: what it picks, in order, as 'metal' or 'trap'. It walks straight and doesn't dodge until something is close, so a person does better
module.exports=`(()=>{const G=__game,TS=24;let F={},K='';
const way=(x,y)=>{const k=(x/TS|0)+','+(y/TS|0);if(K!==G.S.stand.gen){K=G.S.stand.gen;F={}}return F[k]=F[k]||BOT.field(x/TS|0,y/TS|0)};
const go=(x,y)=>{const p=G.S.p,d=Math.hypot(x-p.x,y-p.y);if(d<5)return[0,0];if(d<30)return[(x-p.x)/d,(y-p.y)/d];return BOT.goto(way(x,y))};
BOT.go2=(how,buy)=>{G.playTest();return BOT.stand(how,buy)};BOT.stand=(how='move',buy=['metal','trap'],max=60*400)=>{const S=G.S,T=S.stand;let at=T.bars[0],i=0,cur=null;const deep=(B,z)=>(z.x-B.x)*B.nx+(z.y-B.y)*B.ny;
 for(;i<max&&G.mode!=='dead'&&G.mode!=='title';i++){
  if(G.mode==='gear'){const k=buy[T.ups];G.takeGear(k==='metal'&&T.pick.metal?'trap':k==='trap'&&T.pick.trap?'metal':k);continue}
  const p=S.p;let m=[0,0];const hunt=S.z.filter(z=>!z.dead&&z.st==='hunt'&&!z.hold&&deep(z.bar,z)>-4);
  if(S.phase==='exit')m=go(10.5*TS,13.5*TS);
  else{
   const need=B=>{const n=S.z.filter(z=>!z.dead&&z.bar===B).length;return(n+(B.alarm>0?5:0)+(S.z.some(z=>z.big&&z.bar===B)?4:0))*(B.up?1:3)*(1+(B.max-B.b)/9)};
   if(how==='move'){if(S.phase==='rest'){const l=[...T.bars].sort((a,b)=>a.b/a.max-b.b/b.max)[0];if(l.b<l.max*.95)at=l;else if(T.t<4){const a=T.bars.find(B=>B.alarm>0);if(a)at=a}}
    else if(!S.z.some(z=>!z.dead&&z.bar===at)||T.folk.some(q=>q.by&&q.bar!==at)||i%240===0){const h=T.folk.find(q=>q.by),l=h?h.bar:[...T.bars].sort((a,b)=>need(b)-need(a))[0];if(h||need(l)>need(at)*1.5)at=l}}
   const near=hunt.filter(z=>Math.hypot(z.x-p.x,z.y-p.y)<70);
   if(near.length)m=BOT.move(i);
   else{const h=T.folk.find(q=>q.by&&q.bar===at),d=S.phase==='rest'||!S.z.some(z=>!z.dead&&z.bar===at)?26:52;
    m=h&&how==='move'&&!at.up&&Math.hypot(h.x-p.x,h.y-p.y)>90?go(h.x,h.y):go(at.x+at.nx*d,at.y+at.ny*d)}
   if(S.phase==='rest'&&T.ups<buy.length&&i%20===0){const u=G.useInfo();if(u&&u.ok)G.use()}
   if(S.phase==='fight'&&i%200===0&&S.z.filter(z=>!z.dead&&Math.hypot(z.x-p.x,z.y-p.y)<140).length>4)G.throwNade()}
  G.joy.on=true;G.joy.dx=m[0];G.joy.dy=m[1];G.step();if(BOT.each)BOT.each(i)}
 const l=G.TEST.log[G.TEST.log.length-1];return{end:G.mode,won:G.mode==='title',safe:T.folk.filter(q=>!q.gone).length,secs:Math.round(S.t),wave:T.wave,hurt:l?l.hurt:0,fell:T.fell,theirs:T.theirs,kills:S.kills,big:T.big,left:S.z.length}}})()`;
