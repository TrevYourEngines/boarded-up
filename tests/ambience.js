// background sound: the right place's sound plays, it stays well under the fight, and it stops when it should. It measures loudness; how it sounds needs ears
const {serve,chromium}=require('./lib');
(async()=>{const GAME=await serve(),b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']}),er=[],bad=[];const ok=(n,v,x='')=>{if(!v)bad.push(n+' '+JSON.stringify(x))};
const open=async()=>{const c=await b.newContext({viewport:{width:393,height:739},hasTouch:true}),p=await c.newPage();p.on('pageerror',e=>er.push(e.stack.slice(0,300)));await p.goto(GAME);await p.waitForTimeout(250);await p.tap('[data-a=night]');await p.tap('[data-a=start]');
 await p.evaluate(()=>{window.tap_=(node,ms)=>new Promise(r=>{const{AC}=__game.SOUND,a=AC.createAnalyser();a.fftSize=2048;node.connect(a);const d=new Float32Array(2048);let s=0,n=0,pk=0;const t=setInterval(()=>{a.getFloatTimeDomainData(d);for(const v of d){s+=v*v;n++;pk=Math.max(pk,Math.abs(v))}},40);setTimeout(()=>{clearInterval(t);r({rms:Math.sqrt(s/n),peak:pk})},ms)});
  /* hold the run at the start of a floor, so only the background is heard */
  window.hold=setInterval(()=>{const S=__game.S;S.calm=9;S.p.inv=9;S.sayT=0},50)});return p};
/* the real floors, one browser page for each place */
const FL={hotel:'d1s',water:'d5s',woods:'w2',train:'t2',tower:'x2',labs:'l3'};
const R=await Promise.all(Object.entries(FL).map(async([k,at])=>{const p=await open();const v=await p.evaluate(async([k,at])=>{const G=__game,S=G.S;S.at=at;const small=G.AIR[k].now;G.AIR[k].now=[];G.loadMap(at);S.p.x=G.MP.rows[0].length*12;G.grid();await new Promise(r=>setTimeout(r,2600));const m=await tap_(G.SOUND.BED.out,2000);/* then each small sound once over the bed, not whichever ones chance would play */for(const n of new Set(small)){const t=tap_(G.SOUND.BED.out,1300);G.NOW[n]();const q=await t;if(q.peak>m.peak){m.peak=q.peak;m.by=n}}G.AIR[k].now=small;return{k:G.airOf(),at:G.SOUND.BED.at,...m}},[k,at]);return[k,v,p]}));
for(const[k,v]of R)console.log(k.padEnd(6),'loudness',v.rms.toFixed(4),'peak',v.peak.toFixed(3),v.by||'');
let p=R[0][2];const gun=await p.evaluate(async()=>{const G=__game;G.SOUND.OUT.gain.value=1;const q=tap_(G.SOUND.OUT,1500);for(let i=0;i<7;i++)setTimeout(()=>G.sfx('s0'),i*200);return q}),rip=await p.evaluate(async()=>{const G=__game;const q=tap_(G.SOUND.OUT,1500);for(let i=0;i<7;i++)setTimeout(()=>G.sfx('rip'),i*200);return q});console.log('pistol peak',gun.peak.toFixed(3),'boards peak',rip.peak.toFixed(3));
for(const[k,v]of R)ok(k,v.k===k&&v.at===k&&v.rms>.004&&v.peak<rip.peak*.7&&v.peak<gun.peak*.7,v);
/* the Holdout maps get the same places */
const h=await p.evaluate(()=>{const G=__game,o={};for(const m of['hotel','water','woods','yard','tower']){G.loadMap(m);o[m]=G.airOf()}G.loadMap('d1s');for(const[k,B]of G.BIOMES.map((b,i)=>[i,b]))o[k]=[...new Set(B.floors.map(f=>(G.loadMap(f),G.airOf())))].join();return o});
ok('every map has its place',h.hotel==='hotel'&&h.water==='water'&&h.woods==='woods'&&h.yard==='train'&&h.tower==='tower'&&['hotel','water','woods','train','tower'].every((k,i)=>h[i]===k),h);
/* every small sound runs */
p=R[1][2];ok('small sounds',await p.evaluate(()=>{const G=__game;for(const A of Object.values(G.AIR))for(const k of A.now)G.NOW[k]();return Object.keys(G.NOW).every(k=>Object.values(G.AIR).some(A=>A.now.includes(k)))}));await p.waitForTimeout(2600);
/* mute, the setting and the pause screen all silence it */
const quiet=async(n,f,back)=>{await f();await p.waitForTimeout(900);const v=await p.evaluate(()=>tap_(__game.SOUND.BED.out,500));ok(n+' silences it',v.rms<.0006,v);await back();await p.waitForTimeout(1500);const w=await p.evaluate(()=>tap_(__game.SOUND.BED.out,700));ok(n+' off again',w.rms>.003,w)};
await quiet('mute',()=>p.tap('#bmute'),()=>p.tap('#bmute'));await quiet('pause',()=>p.tap('#bpause'),()=>p.tap('[data-a=resume]'));await quiet('setting',()=>p.evaluate(()=>{__game.CFG.air=false}),()=>p.evaluate(()=>{__game.CFG.air=true}));
await p.tap('#bpause');await p.tap('[data-a=settings]');await p.tap('[data-t=air]');ok('kept',await p.evaluate(()=>JSON.parse(localStorage.bu_cfg).air===false));
/* a browser with no sound at all */
{const c=await b.newContext();await c.addInitScript(()=>{delete window.AudioContext;delete window.webkitAudioContext});const q=await c.newPage();q.on('pageerror',e=>er.push(e.message));await q.goto(GAME);await q.click('[data-a=night]');await q.click('[data-a=start]');await q.waitForTimeout(800);ok('plays without sound',await q.evaluate(()=>__game.S.t>.2))}
console.log(bad.length?'BAD '+bad.join('\n BAD '):'all ok','errors',er);await b.close();process.exit(bad.length||er.length?1:0)})().catch(e=>{console.error(e);process.exit(1)})
