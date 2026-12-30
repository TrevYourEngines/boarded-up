// the website with the server switched off: it still opens and plays, takes an update on the second visit, and never keeps a wrong page
const {chromium,ROOT}=require('./lib'),http=require('http'),fs=require('fs'),crypto=require('crypto');
const T={html:'text/html; charset=utf-8',svg:'image/svg+xml',png:'image/png',js:'text/javascript',webmanifest:'application/manifest+json'};
const page=fs.readFileSync(ROOT+'/index.html','utf8'),sw=fs.readFileSync(ROOT+'/sw.js','utf8'),sha=t=>crypto.createHash('sha256').update(t).digest('hex');
const swap={};let up=true;
const s=http.createServer((q,r)=>{if(!up)return q.socket.destroy();const f=q.url.split('?')[0].replace(/^\/boarded-up\//,'')||'index.html';if(!swap[f]&&!fs.existsSync(ROOT+'/'+f)){r.writeHead(404);return r.end()}
 r.writeHead(200,{'content-type':T[f.split('.').pop()]||'text/plain','cache-control':'max-age=600'});r.end(swap[f]||fs.readFileSync(ROOT+'/'+f))});
s.listen(0,async()=>{const U=`http://localhost:${s.address().port}/boarded-up/`,b=await chromium.launch();let bad=0;const ok=(k,v,x='')=>{if(!v)bad++;console.log(v?'ok ':'BAD',k,x)};
const c=await b.newContext({viewport:{width:393,height:739},hasTouch:true}),er=[];c.on('page',p=>p.on('pageerror',e=>er.push(e.message)));
const wait=ms=>new Promise(r=>setTimeout(r,ms)),open=async(u=U)=>{const p=await c.newPage();await p.goto(u);await p.waitForFunction(()=>window.__game);return p};
const line=async p=>{await p.tap('#ov [data-a=settings]');await wait(300);const t=await p.textContent('#offst');await p.tap('#ov [data-a=back]');return t};
const keys=p=>p.evaluate(()=>caches.keys()),state=p=>p.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();await r.update().catch(()=>{});for(let i=0;i<40&&(r.installing||r.waiting||r.active.state!=='activated');i++)await new Promise(q=>setTimeout(q,100));return caches.keys()});
ok('worker was built for this page',sw.includes(sha(page)));
let p=await open();await p.waitForFunction(()=>navigator.serviceWorker.controller);await wait(200);ok('says it is ready',await line(p)==='Ready to play offline');
const m=JSON.parse(fs.readFileSync(ROOT+'/manifest.webmanifest','utf8'));for(const i of m.icons){const z=fs.readFileSync(ROOT+'/'+i.src);ok(i.src+' size',z.readUInt32BE(16)+'x'+z.readUInt32BE(20)===i.sizes)}
ok('iPhone icon',/rel="apple-touch-icon" href="apple-touch-icon.png\?[\d.]+"/.test(page)&&fs.readFileSync(ROOT+'/apple-touch-icon.png').readUInt32BE(16)===180);
await p.evaluate(()=>{localStorage.bu_deep='7'});await p.close();
up=false;for(const u of[U,U+'?from=link',U+'index.html']){p=await open(u);await p.tap('[data-a=night]');await p.tap('#ov [data-a=start]');await wait(1200);ok('server off, plays: '+(u.slice(U.length)||'./'),await p.evaluate(()=>__game.mode==='play'&&__game.S.t>.5));if(u===U){await p.screenshot({path:'offline.png'});ok('save kept',await p.evaluate(()=>localStorage.bu_deep)==='7')}await p.close()}
ok('server really was off',await fetch(U).then(()=>false,()=>true));
// a new release whose page hasn't arrived yet: the old copy must stay
up=true;const next=page.replace('</title>',' 2</title>');swap['sw.js']=sw.replace(sha(page),sha(next));
p=await open();ok('new worker, old page: keeps the last good copy',String(await state(p))==='boarded-up-'+sha(page));await p.close();up=false;p=await open();ok('and still opens offline',await p.title()==='Boarded Up');await p.close();
up=true;swap['index.html']=next;p=await open();ok('update: first visit plays the old copy',await p.title()==='Boarded Up');ok('and saves the new one',String(await state(p))==='boarded-up-'+sha(next),await keys(p));await p.close();
up=false;p=await open();ok('second visit is new, even offline',await p.title()==='Boarded Up 2');ok('save kept after update',await p.evaluate(()=>localStorage.bu_deep)==='7');
// the browser threw the copy away
await p.evaluate(()=>caches.keys().then(k=>Promise.all(k.map(q=>caches.delete(q)))));ok('says when it is not saved',await line(p)==='Not saved for offline play yet');await p.close();up=true;p=await open();ok('copy gone, server on: opens',await p.title()==='Boarded Up 2');
ok('no errors',!er.length,er.join());await b.close();s.close();process.exit(bad?1:0)});
