const {ARCADE,chromium,devices}=require('./lib');
(async()=>{const b=await chromium.launch();const ip={...devices['iPhone 14'],viewport:{width:393,height:739}};delete ip.defaultBrowserType;
for(const f of ['zombies.html','zombies-2.html'])for(const hol of f==='zombies.html'?[0]:[0,1,2]){const c=await b.newContext(ip);await c.addInitScript(h=>localStorage.setItem('bu_cfg',JSON.stringify({holiday:h>0,map:h>1?'hotel':'hospital'})),hol);const p=await c.newPage();await p.goto(ARCADE+'/games/'+f);await p.waitForTimeout(1200);
console.log(f,hol,JSON.stringify(await p.evaluate(()=>{const G=__game;G.manual(true);G.play();const S=G.S;S.power=true;S.round=12;const T=(n,f)=>{const t=performance.now();for(let i=0;i<n;i++)f();return+((performance.now()-t)/n).toFixed(2)};
const r={};const px=document.querySelector('canvas').getContext('2d');const R=()=>{G.render();px.getImageData(0,0,1,1)};
for(let i=0;i<20;i++)R();r.empty=T(100,R);for(let i=0;i<28;i++){G.spawnZ();const z=S.z[S.z.length-1];z.st='hunt';z.w=null;z.x=S.p.x+(i%6-3)*22+11;z.y=S.p.y+((i/6|0)-2)*20+10}R();r.crowd=T(100,R);
S.power=false;R();r.crowdDark=T(100,R);S.power=true;S.p.hp=60;R();r.hurt=T(100,R);S.p.hp=100;
// by operation
const P=CanvasRenderingContext2D.prototype,o=P.drawImage;let area=0,n=0;P.drawImage=function(...a){n++;const w=a.length>5?a[7]:a.length>3?a[3]:a[0].width,h=a.length>5?a[8]:a.length>3?a[4]:a[0].height;area+=Math.abs(w*h)*(this.canvas.id?1:1);return o.apply(this,a)};G.render();P.drawImage=o;r.draws=n;r.Mpx=+(area/1e6).toFixed(2);return r})));await c.close()}
await b.close()})()
