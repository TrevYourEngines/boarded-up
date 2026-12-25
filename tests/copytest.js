// Copy game code, pasted into a stand-in for Open Relay's preview, with saving allowed and blocked. The real app is not tested here
const {ARCADEDIR,chromium,devices}=require('./lib');const http=require('http'),fs=require('fs'),path=require('path');const R=ARCADEDIR;
const esc=t=>t.replaceAll('\\','\\\\').replaceAll('`','\\`').replaceAll('${','\\${').replaceAll('</script','<\\/script');
// stand-in for Open Relay's preview: the note's code arrives as a template string and is put in a div with no height
const SH='<!DOCTYPE html><html><body style="margin:0"><div id="r"></div><script>function finalizeContent(h){const r=document.getElementById("r");r.innerHTML=h;for(const o of r.querySelectorAll("script")){const n=document.createElement("script");n.textContent=o.textContent;o.replaceWith(n)}}\n@@CALL@@</script></body></html>';
http.createServer((q,s)=>{const u=q.url.split(/[?#]/)[0],f=path.join(R,u==='/'?'index.html':u);fs.readFile(f,(e,d)=>{s.writeHead(e?404:200,{'content-type':{html:'text/html',jpg:'image/jpeg',txt:'text/plain'}[f.split('.').pop()]||''});s.end(d)})}).listen(8126);
(async()=>{const b=await chromium.launch();const ip={...devices['iPhone 14'],viewport:{width:393,height:739}};delete ip.defaultBrowserType;
 const c=await b.newContext({...ip,permissions:['clipboard-read','clipboard-write']});await c.route('**/fonts.googleapis.com/**',r=>r.abort());const p=await c.newPage();p.on('pageerror',e=>console.log('PAGE',e.message));await p.goto('http://localhost:8126/');await p.waitForTimeout(1500);
 await p.click('[data-code=zombies]');await p.waitForTimeout(500);const t=await p.evaluate(()=>navigator.clipboard.readText()),code=t.match(/^```html\n([\s\S]*)\n```\n$/)[1];console.log('pasted bytes',Buffer.byteLength(t),'fences',t.split('```').length-1);
 fs.writeFileSync('/tmp/relay.html',SH.replace('@@CALL@@',()=>'finalizeContent(`'+esc(code)+'`);'));
 for(const block of[false,true]){const x=await b.newContext(ip),er=[];await x.route('**/*',r=>r.request().url()==='https://localhost/'?r.fulfill({contentType:'text/html; charset=utf-8',body:fs.readFileSync('/tmp/relay.html','utf8')}):(er.push('NET '+r.request().url()),r.abort()));if(block)await x.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw Error('blocked')}})});
 const q=await x.newPage();q.on('pageerror',e=>er.push(e.message));await q.goto('https://localhost/');await q.waitForTimeout(1200);const f=q.frames()[1];
 const same=(await q.evaluate(()=>document.querySelector('iframe').srcdoc))===fs.readFileSync(R+'/games/zombies-2.html','utf8').trim();
 {const A=await q.evaluate(()=>document.querySelector('iframe').srcdoc),B=fs.readFileSync(R+'/games/zombies-2.html','utf8').trim();if(A!==B){let i=0;while(A[i]===B[i])i++;console.log(A.length,B.length,i,JSON.stringify(A.slice(i-30,i+50)),JSON.stringify(B.slice(i-30,i+50)))}}
 const r=await f.evaluate(()=>{const G=__game;[...document.querySelectorAll('button')].find(b=>/^play/i.test(b.textContent.trim())&&b.offsetParent)?.click();return G.mode});await q.waitForTimeout(1500);
 console.log('storage blocked',block,'| same code',same,'| mode',r,await f.evaluate(()=>__game.S.t.toFixed(1)+'s played'),'| errors',er);await q.screenshot({path:'/tmp/relay-'+block+'.png'})}
 await b.close();process.exit()})().catch(e=>{console.error(e);process.exit(1)})
