// the real public page: the same bytes as the clone, loads clean, plays, and keeps a save after a reload. Run after a push, once Pages has rebuilt
const {chromium,ROOT}=require('./lib'),fs=require('fs'),{execFileSync}=require('child_process');
const U='https://trevyourengines.github.io/boarded-up/',D=ROOT;
(async()=>{let bad=0;const ok=(k,v,x='')=>{if(!v)bad++;console.log(v?'ok ':'BAD',k,x)};
const live=execFileSync('curl',['-s',U+'?t='+Date.now()],{maxBuffer:1e7});ok('same as the pushed game',live.equals(fs.readFileSync(D+'/index.html')),live.length+' bytes');
const b=await chromium.launch(process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{}),c=await b.newContext({viewport:{width:393,height:739},hasTouch:true}),p=await c.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));p.on('response',r=>r.status()>=400&&er.push(r.status()+' '+r.url()));
await p.goto(U);await p.waitForTimeout(600);ok('start screen',await p.evaluate(()=>__game.mode)==='title');await p.tap('[data-a=night]');await p.tap('#ov [data-a=start]');await p.waitForFunction(()=>__game.S.log.f.length>0,null,{timeout:20000});
await p.screenshot({path:ROOT+'/out/live.png'});await p.evaluate(()=>{const G=__game;G.S.p.inv=0;G.S.p.hp=1;G.hurtP(5000,0)});await p.reload();await p.waitForTimeout(500);ok('run history kept',await p.evaluate(()=>JSON.parse(localStorage.bu_runs||'[]').length)===1);ok('no errors',!er.length,er.join());
await b.close();process.exit(bad?1:0)})().catch(e=>{console.error(e.message);process.exit(1)});
