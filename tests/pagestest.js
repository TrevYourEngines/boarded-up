// the public website copy, served from a sub-folder the way GitHub Pages does: loads clean, asks for nothing else, plays, and keeps its saves
const {chromium,ROOT}=require('./lib'),http=require('http'),fs=require('fs'),D=ROOT;
const T={html:'text/html; charset=utf-8',svg:'image/svg+xml',png:'image/png',js:'text/javascript',webmanifest:'application/manifest+json'};
const s=http.createServer((q,r)=>{const u=q.url.split('?')[0];const f=D+u.replace('/boarded-up','').replace(/\/$/,'/index.html');if(!u.startsWith('/boarded-up/')||!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[f.split('.').pop()]||'text/plain'});r.end(fs.readFileSync(f))});
s.listen(0,async()=>{const U=`http://localhost:${s.address().port}/boarded-up/`,b=await chromium.launch();let bad=0;const ok=(k,v,x='')=>{if(!v)bad++;console.log(v?'ok ':'BAD',k,x)};
for(const[w,h]of[[393,739],[1280,800]]){const c=await b.newContext({viewport:{width:w,height:h},hasTouch:true}),er=[],rq=[];const p=await c.newPage();p.on('pageerror',e=>er.push(e.message));p.on('console',m=>m.type()==='error'&&er.push(m.text()));p.on('request',q=>rq.push(q.url()));p.on('response',r=>r.status()>=400&&er.push(r.status()+' '+r.url()));
 await p.goto(U);await p.waitForTimeout(600);ok(w+' start screen',await p.evaluate(()=>__game.mode)==='title');await p.screenshot({path:`site-${w}.png`});
 await p.tap('[data-a=night]');await p.tap('#ov [data-a=start]');await p.waitForTimeout(1200);ok(w+' plays',await p.evaluate(()=>__game.mode)==='play');await p.screenshot({path:`site-${w}-play.png`});
 await p.waitForFunction(()=>__game.S.log.f.length>0,null,{timeout:20000}); // a run is only logged once its first round has started
 await p.evaluate(()=>{const G=__game;G.S.round=4;G.S.p.inv=0;G.S.p.hp=1;G.S.p.armor=0;G.hurtP(5000,0)});await p.waitForTimeout(300);
 const save=()=>p.evaluate(()=>JSON.stringify(Object.keys(localStorage).sort().map(k=>[k,localStorage[k]])));const a=await save();ok(w+' run saved',/bu_runs/.test(a)&&/bu_(best|deep)/.test(a),a.length+' characters');
 await p.reload();await p.waitForTimeout(500);ok(w+' still there after reload',await save()===a);await p.close();const p2=await c.newPage();await p2.goto(U);ok(w+' still there in a new tab',await p2.evaluate(()=>JSON.parse(localStorage.bu_runs).length)===1);
 ok(w+' only its own files',rq.every(u=>u.startsWith(U)),[...new Set(rq)].length);ok(w+' no errors',!er.length,er.join());await c.close()}
const h=fs.readFileSync(D+'/index.html','utf8');for(const f of['icon.svg','preview.png'])ok(f+' is there and linked',h.includes(f)&&fs.existsSync(D+'/'+f));ok('nothing private',!/claude\.ai|anthropic|\/home\/|\/mnt\/|[\w.]+@[\w-]+\.\w/i.test(h));
await b.close();s.close();process.exit(bad?1:0)});
