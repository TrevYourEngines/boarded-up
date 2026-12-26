// what every test shares: the browser, and where the game is. GAME=/path/to/other.html tests another build
const path=require('path'),fs=require('fs'),root=path.join(__dirname,'..');
let pw;try{pw=require('playwright')}catch(e){pw=require(process.env.PLAYWRIGHT||'/opt/node22/lib/node_modules/playwright')}
const GAMEFILE=process.env.GAME||path.join(root,'index.html');
// a few tests compare with the arcade that also hosts the game. check.py leaves them out where it isn't there
const ARCADEDIR=process.env.ARCADE||'/home/user/arcade';
// the game at a web address, on a port of its own. Chrome sometimes drops a save when a file:// page reloads, and never does it for http
const serve=()=>new Promise(r=>{const s=require('http').createServer((q,o)=>{o.writeHead(200,{'content-type':'text/html; charset=utf-8'});o.end(fs.readFileSync(GAMEFILE))}).listen(0,'127.0.0.1',()=>{s.unref();r('http://127.0.0.1:'+s.address().port+'/')})});
// the game skips the start screen's slides and the move through the door on a device set to reduce motion, so the tests ask for that.
// A test of the moves themselves passes reducedMotion:'no-preference'
const chromium=Object.create(pw.chromium);chromium.launch=async o=>{const b=await pw.chromium.launch(o),calm=f=>(q={})=>f.call(b,{reducedMotion:'reduce',...q});b.newContext=calm(b.newContext);b.newPage=calm(b.newPage);return b};
module.exports={...pw,chromium,serve,GAMEFILE,GAME:'file://'+GAMEFILE,ARCADEDIR,ARCADE:'file://'+ARCADEDIR,ROOT:root};
