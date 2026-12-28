// plays the two survivors, injected into the page after bot.js. how: 'stay' never leaves them, 'roam' forgets them, 'help' roams and runs back when one is being hurt
module.exports=`(()=>{const G=__game,TS=24;BOT.pair=(floor,build,any,how,max=60*300)=>{Object.assign(G.TEST,{floor,build,any});G.playTest();const S=G.S,P=S.pair,[a,b]=P.folk,mx=(a.x+b.x)/2,my=(a.y+b.y)/2;let F=null,i=0,run=0;
 for(;i<max&&G.mode==='play';i++){const p=S.p,live=P.folk.filter(q=>!q.dead);F=F||BOT.field(a.x/TS|0,a.y/TS|0);let m;
  const close=S.z.some(z=>!z.dead&&!z.prey&&z.st==='hunt'&&Math.hypot(z.x-p.x,z.y-p.y)<75),d=Math.hypot(mx-p.x,my-p.y);
  if(live.some(q=>q.hurt>0))run=120;run--;
  const back=S.phase!=='exit'&&live.length&&(how==='stay'||how==='help'&&run>0);
  if(back&&(!close||d>110)&&d>50)m=BOT.goto(F);else if(back&&!close)m=[0,0];else m=BOT.move(i);
  G.joy.on=true;G.joy.dx=m[0];G.joy.dy=m[1];G.step();if(i%200===0&&S.z.filter(z=>z.st==='hunt').length>4)G.throwNade();if(BOT.each)BOT.each(i)}
 const l=G.TEST.log[G.TEST.log.length-1];return{won:G.mode==='title',mode:G.mode,live:P.folk.filter(q=>!q.dead).length,guard:!a.dead,secs:Math.round(S.t),hurt:l.hurt,near:l.near,kills:l.kills,theirs:l.theirs,left:S.left+S.z.length}}})()`;
