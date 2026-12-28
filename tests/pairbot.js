// plays a floor with the two survivors, injected into the page after bot.js. how: 'stay' never leaves them, 'roam' forgets them, 'help' roams and runs back when one is being hurt
// each build is about what a run holds on that floor: guns, cards, upgraded. Past the train it is a card for every floor on the way, picked for damage, and upgraded guns
module.exports=`(()=>{const G=__game,TS=24,early={light:[[['smg',{}]],{sharp:1,hearty:1}],typical:[[['ar',{}]],{sharp:1,hearty:1,quick:1}],strong:[[['ar',{sight:1}],['pump',{}]],{sharp:2,hearty:1,quick:1}]},
 mid={light:[[['ar',{}]],{sharp:2,hearty:1,pad:1}],typical:[[['ar',{sight:1,ext:1}],['pump',{}]],{sharp:3,hearty:2,quick:1,pad:1}],strong:[[['lmg',{sight:1,ext:1}],['pump',{}]],{sharp:3,hearty:2,quick:1,pad:1,drain:1}]},
 woods={light:[[['ar',{ext:1},1]],{sharp:3,hearty:2,pad:2,quick:1}],typical:[[['lmg',{sight:1,ext:1},1],['pump',{}]],{sharp:3,hearty:2,pad:2,quick:1,drain:1}],strong:[[['lmg',{sight:1,ext:1,crit:1},1],['auto',{ext:1},1]],{sharp:4,mark:1,hearty:2,pad:2,quick:1,drain:1}]};
 BOT.kit=(r,build)=>{const S=G.S,B=(r<6?early:r<11?mid:woods)[build];S.guns=B[0].map(([id,m,up])=>({id,mag:9,m:{...m},up:!!up}));S.c={...B[1]};S.cur=0;S.p.maxHp=100+25*(B[1].hearty||0);S.p.hp=S.p.maxHp};
 /* floor r with them on it, as the first night has it */
 BOT.pairFloor=(r,build='typical')=>{G.play();const S=G.S;if(r>20){BOT.far(4,h=>['gun','hearty','sharp','ext','crit','mark','pad'].find(k=>h.includes(k))||h[0]);for(const w of S.guns)w.up=true;S.c.hearty=Math.max(4,S.c.hearty||0);S.p.maxHp=300}
  let n=0;do{S.round=r-1;S.points=0;S.risk='';S.jobs=['pair'];S.idleFloors=1;G.descend()}while(!S.pair&&n++<200);if(BOT.alone)S.pair=S.job=null;if(r<21)BOT.kit(r,build);S.p.hp=S.p.maxHp;return S};
 BOT.pair=(r,build,how,max=60*240)=>{BOT.alone=how==='alone';const S=BOT.pairFloor(r,build),P=S.pair||{folk:[],theirs:0},[a,b]=P.folk.length?P.folk:[S.p,S.p],mx=(a.x+b.x)/2,my=(a.y+b.y)/2;let F=null,i=0,run=0;
 for(;i<max&&G.mode==='play'&&S.phase!=='exit';i++){const p=S.p,live=P.folk.filter(q=>!q.dead);F=F||BOT.field(a.x/TS|0,a.y/TS|0);let m;
  const close=S.z.some(z=>!z.dead&&!z.prey&&z.st==='hunt'&&Math.hypot(z.x-p.x,z.y-p.y)<75),d=Math.hypot(mx-p.x,my-p.y);
  if(live.some(q=>q.hurt>0))run=120;run--;
  const back=live.length&&(how==='stay'||how==='help'&&run>0);
  if(back&&(!close||d>110)&&d>50)m=BOT.goto(F);else if(back&&!close)m=[0,0];else m=BOT.move(i);
  G.joy.on=true;G.joy.dx=m[0];G.joy.dy=m[1];G.step();if(i%200===0&&S.z.filter(z=>z.st==='hunt').length>4)G.throwNade();if(BOT.each)BOT.each(i)}
 const hung=G.mode==='play'&&S.phase!=='exit';return{won:S.phase==='exit',hung,live:P.folk.filter(q=>!q.dead).length,secs:Math.round(i/60),hurt:Object.values(S.log.hurt).reduce((a,b)=>a+b,0),kills:S.kills,theirs:P.theirs,left:S.left+S.z.length}}})()`;
