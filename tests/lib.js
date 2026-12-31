// what every test shares: the browser, and where the game is. GAME=/path/to/other.html tests another build
const path=require('path'),fs=require('fs'),root=path.join(__dirname,'..');
let pw;try{pw=require('playwright')}catch(e){pw=require(process.env.PLAYWRIGHT||'/opt/node22/lib/node_modules/playwright')}
const GAMEFILE=process.env.GAME||path.join(root,'index.html');
// the game at a web address, on a port of its own. Chrome sometimes drops a save when a file:// page reloads, and never does it for http
const serve=()=>new Promise(r=>{const s=require('http').createServer((q,o)=>{o.writeHead(200,{'content-type':'text/html; charset=utf-8'});o.end(fs.readFileSync(GAMEFILE))}).listen(0,'127.0.0.1',()=>{s.unref();r('http://127.0.0.1:'+s.address().port+'/')})});
// the game skips the start screen's slides and the move through the door on a device set to reduce motion, so the tests ask for that.
// A test of the moves themselves passes reducedMotion:'no-preference'
// With SEED set (check.py does it) every page gets the same dice, so a failure comes back on the next run. They start over when a test takes the game's clock with manual(true)
const dice=n=>{let s;const again=()=>{s=n*7919+7};again();Math.random=()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 let g;Object.defineProperty(window,'__game',{configurable:true,get:()=>g,set(v){g=v;const m=v.manual;v.manual=on=>{if(on)again();return m(on)}}})};
const SEED=+process.env.SEED||0;
const chromium=Object.create(pw.chromium);chromium.launch=async o=>{const b=await pw.chromium.launch(o),same=async x=>{if(SEED)await x.addInitScript(dice,SEED);return x},calm=f=>async(q={})=>same(await f.call(b,{reducedMotion:'reduce',...q}));b.newContext=calm(b.newContext);b.newPage=calm(b.newPage);return b};
module.exports={...pw,chromium,serve,GAMEFILE,GAME:'file://'+GAMEFILE,ROOT:root};
