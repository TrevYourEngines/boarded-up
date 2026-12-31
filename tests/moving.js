// fires, fans and lights that move by themselves: they do move, they stand still for a device set to reduce motion (fires only slow down),
// they stay near their own piece of furniture, and they don't touch the dice
const {GAME,chromium}=require('./lib');
(async()=>{const b=await chromium.launch(),er=[],bad=[];const ok=(n,v,x='')=>{console.log(v?'ok ':'BAD',n,v?'':JSON.stringify(x));if(!v)bad.push(n)};
const KINDS={hearth:'w2',stove:'d3',boiler:'d4',cooler:'x5',servers:'x4',mast:'x5',console2:'l2',galley:'t3',range:'d2',taste:'d5',pool:'d8',pump:'l2',cube:'x4',culvert:'w1'};
for(const motion of['no-preference','reduce']){const c=await b.newContext({viewport:{width:393,height:739},reducedMotion:motion});await c.addInitScript(()=>localStorage.setItem('bu_cfg','{"mode":"night","holiday":false,"shake":false}'));const p=await c.newPage();p.on('pageerror',e=>er.push(e.stack.slice(0,300)));await p.goto(GAME);await p.waitForTimeout(300);
 const R=await p.evaluate(K=>{const G=__game,out={};G.manual(true);G.play();
  for(const k in K)for(const m of[K[k],K[k]+'m']){try{G.loadMap(m)}catch(e){continue}const f=(G.MP.f||[]).find(o=>o[0]===k);if(!f||m.endsWith('m')&&!G.MP.flip){if(!m.endsWith('m'))out[k+' '+m]=null;continue}
   const S=G.S,W=G.MP.rows[0].length*24,wc=G.wc,q=wc.getContext('2d',{willReadFrequently:true}),x=f[1]*24,y=f[2]*24,w=f[3]*24,h=f[4]*24,l=G.MP.flip?W-x-w:x,ox=l-40,oy=y-90;let first=null,moved=0,far=0,dice=0;const r0=Math.random;Math.random=()=>{dice++;return r0()};const own=G.MP.f;G.MP.f=[f];const creek=G.MP.creek;/* both pictures of the room, before the creek is taken away */G.drawMoving(0,0,true);G.drawMoving(0,0,false);G.MP.creek=null;
   for(let i=0;i<14;i++){S.t=50+i*.17;q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,wc.width,wc.height);G.drawMoving(ox,oy,true);const d=q.getImageData(0,0,wc.width,wc.height).data;
    for(let j=0;j<d.length;j+=4)if(d[j+3]){const X=j/4%wc.width,Y=j/4/wc.width|0;if(X<40-6||X>=40+w+(k==='culvert'?60:6)||Y<90-80||Y>=90+h)far++}
    if(first){let n=0;for(let j=0;j<d.length;j+=4)if(Math.abs(d[j]-first[j])+Math.abs(d[j+1]-first[j+1])+Math.abs(d[j+2]-first[j+2])+Math.abs(d[j+3]-first[j+3])>12)n++;moved=Math.max(moved,n)}first=first||d}
   G.MP.f=own;G.MP.creek=creek;Math.random=r0;out[k+' '+m]=[moved,far,dice]}
  return out},KINDS);
 for(const k in R){const v=R[k];if(!v){ok(k+' is on its floor',false);continue}const fire=/hearth|stove|boiler|taste|pool|cube|culvert/.test(k);if(motion==='no-preference')ok(k+' moves',v[0]>0,v);else if(!fire)ok(k+' stands still with reduced motion',v[0]===0,v);ok(k+' stays at its place',v[1]===0,v);ok(k+' leaves the dice alone',v[2]===0,v)}}
// a door swings aside when it opens, then it is gone. One that was open from the start doesn't
{const p=await b.newPage();p.on('pageerror',e=>er.push(e.stack.slice(0,300)));await p.goto(GAME);const v=await p.evaluate(()=>{const G=__game;G.manual(true);G.CFG.shake=false;G.CFG.mode='classic';G.CFG.map='hotel';G.play();const S=G.S,k=Object.keys(G.DOORS)[0],d=G.DOORS[k].t[0];S.p.x=d.cx;S.p.y=d.cy+40;S.rooms=S.rooms.map(()=>true);S.power=true;
 const pic=()=>{const r=Math.random;Math.random=()=>.5;const s=S.shake;S.shake=0;G.render();S.shake=s;Math.random=r;const x=Math.round(d.cx-S.cam.x)-20,y=Math.round(d.cy-S.cam.y)-20,a=G.wc.getContext('2d').getImageData(x,y,40,40).data;let n=0;for(let i=0;i<a.length;i+=4)n+=a[i]*3+a[i+1]*5+a[i+2]*7;return n};
 const t=S.t,shut=pic();S.open[k]=true;pic();S.t=t+.12;const mid=pic();S.t=t+.5;const gone=pic();S.t=t+.12;S.t=t+.6;return[shut!==mid,mid!==gone,Object.keys(G.DOORS).length]}).catch(x=>[x.message]);ok('a door swings aside, then it is gone',v[0]===true&&v[1]===true,v)}
console.log('errors',JSON.stringify(er));if(er.length)bad.push('errors');await b.close();process.exit(bad.length?1:0)})()
