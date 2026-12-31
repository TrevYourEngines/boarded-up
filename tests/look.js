// the character screen: old saves keep their look, every choice changes the picture and fits its frame, you stay in view, and it is all kept
const {GAME,serve,chromium}=require('./lib');
(async()=>{const b=await chromium.launch(),er=[],url=await serve();const ok=(k,v,x='')=>console.log(v?'ok ':'BAD',k,v?'':JSON.stringify(x));
const open=async(w,h,cfg)=>{const c=await b.newContext({viewport:{width:w,height:h},hasTouch:true});await c.addInitScript(m=>localStorage.getItem('bu_cfg')||localStorage.setItem('bu_cfg',JSON.stringify(m)),cfg||{});const p=await c.newPage();p.on('pageerror',e=>er.push(e.message));await p.goto(url);await p.waitForTimeout(300);return p};
const TABS=['Body','Face','Hair','Clothes','Hats'];
let p=await open(393,739,{look:{skin:3,hair:2,style:1,top:5,pants:2,pack:5,hat:4}});
ok('an old save keeps its look, and gets nothing new',await p.evaluate(()=>{const L=__game.CFG.look;return[L.skin,L.hair,L.style,L.top,L.pants,L.pack,L.hat].join()==='3,2,1,5,2,5,4'&&['body','beard','worn','cut','hatc'].every(k=>L[k]===0)}));
/* every shape and color, both bodies, from three sides in four steps: different from the first, and never cut off by the frame */
const r=await p.evaluate(()=>{const{OPT,chr,refreshLook,CFG}=__game,L=CFG.look,o={same:[],cut:[],n:0};
 const shots=()=>{refreshLook();let s='';for(let f=0;f<3;f++)for(let n=0;n<8;n+=2){const c=chr('player',0,f,n).c;s+=c.toDataURL();const W=c.width,H=c.height,d=c.getContext('2d').getImageData(0,0,W,H).data;let e=0;
  /* the outline is one dot wide, so anything lighter on the edge means the outline didn't fit */
  for(let i=0;i<W;i++)for(const y of[0,H-1]){const q=(y*W+i)*4;if(d[q+3]===255&&d[q]+d[q+1]+d[q+2]>150)e=1}for(let y=0;y<H;y++)for(const x of[0,W-1]){const q=(y*W+x)*4;if(d[q+3]===255&&d[q]+d[q+1]+d[q+2]>150)e=1}
  if(e)o.cut.push([L.body,k,L[k],f,n].join())}return s};let k='';
 for(const body of[0,1]){for(k in OPT){for(const q in L)L[q]=0;L.body=body;if(k==='body')continue;if(k==='hatc')L.hat=1;const seen=new Set();for(let i=0;i<OPT[k].length;i++){L[k]=i;const s=shots();o.n++;if(seen.has(s)&&!(k==='hatc'))o.same.push(k+i);seen.add(s)}}}
 for(const q in L)L[q]=0;const a=shots();L.body=1;o.bodies=a!==shots();L.body=0;return o});
ok('two bodies',r.bodies);ok(r.n+' looks, each one different',r.n>100&&!r.same.length,r.same);ok('none is cut off',!r.cut.length,r.cut);
/* picking, on the screen */
await p.tap('[data-a=settings]');await p.tap('[data-a=look]');await p.tap('[data-o=body][data-i="1"]');await p.tap('[data-lt=Hats]');ok('no hat, no hat color',!await p.isVisible('#o-hatc'));
await p.tap('[data-o=hat][data-i="1"]');ok('a color for a cap',await p.isVisible('#o-hatc'));await p.tap('[data-o=hatc][data-i="7"]');await p.tap('[data-lt=Hair]');await p.tap('[data-o=hair][data-i="11"]');
await p.tap('[data-lt=Clothes]');await p.tap('[data-o=pack][data-i="8"]');ok('one is marked in each group',await p.$$eval('.opts .opt',l=>l.every(g=>g.querySelectorAll('[aria-pressed=true]').length===1)));
await p.tap('[data-a=back]');await p.reload();await p.waitForTimeout(300);ok('kept',await p.evaluate(()=>{const L=__game.CFG.look;return[L.body,L.hat,L.hatc,L.hair,L.pack].join()})==='1,1,7,11,8');
ok('Randomize stays in the lists',await p.evaluate(()=>{const G=__game;G.screen('look');for(let i=0;i<200;i++){document.querySelector('[data-a=random]').click();for(const k in G.OPT)if(!(G.CFG.look[k]>=0&&G.CFG.look[k]<G.OPT[k].length))return false;if(G.CFG.look.body===1&&G.CFG.look.beard)return false}return true}));await p.context().close();
/* sizes: you and Done in view on every tab, buttons big enough, words inside them, and the last choice can be reached */
for(const[w,h]of[[393,739],[375,553],[320,568],[430,840],[667,331],[844,390],[1280,800]]){p=await open(w,h);const bad=[];await p.evaluate(()=>{Object.assign(__game.CFG.look,{hat:1,body:1});__game.screen('look')});
 for(const t of TABS){await p.tap(`[data-lt=${t}]`);await p.waitForTimeout(60);bad.push(...await p.evaluate(t=>{const o=[],box=document.querySelector('.opts');box.scrollTop=1e5;
  for(const q of['#prev','[data-a=back]','[data-a=random]','[data-lt=Hats]','.opt:last-child button:last-child']){const r=document.querySelector(q).getBoundingClientRect();if(r.top<0||r.left<0||r.right>innerWidth||r.bottom>innerHeight+1)o.push(t+' out of view '+q)}
  for(const e of document.querySelectorAll('#ov button')){const r=e.getBoundingClientRect(),c=document.createRange();c.selectNodeContents(e);const i=c.getBoundingClientRect();if(r.width<43.5||r.height<43.5)o.push(t+' small '+(e.textContent||e.ariaLabel));if(i.width>r.width)o.push(t+' wide '+e.textContent)}
  if(box.scrollWidth>box.clientWidth+1)o.push(t+' sideways');return o},t))}
 ok(`${w}x${h}`,!bad.length,bad);await p.screenshot({path:`look-${w}.png`});await p.context().close()}
console.log('errors',er);await b.close()})().catch(e=>{console.error(e);process.exit(1)})
