// How to play: three pages, nothing cut off, and it opens on the mode you picked
const {GAME,chromium}=require('./lib');
(async()=>{const b=await chromium.launch(),er=[],ok=(k,v,x='')=>console.log(v?'ok ':'BAD',k,x);
await Promise.all([[393,739],[375,553],[667,331],[1280,800]].map(async([w,h])=>{const T=w+'x'+h+' ',p=await b.newPage({viewport:{width:w,height:h},hasTouch:true});p.on('pageerror',e=>er.push(e.message));await p.goto(GAME);await p.waitForTimeout(300);
 const on=()=>p.$eval('[data-h][aria-pressed=true]',e=>e.dataset.h);await p.tap('[data-g=classic]');await p.tap('[data-a=help]');ok(T+'opens on Holdout',await on()==='classic');
 for(const k of['night','keys','classic']){await p.tap(`[data-h=${k}]`);const cut=await p.$$eval('#ov button,#ov li',e=>e.filter(x=>x.scrollWidth>x.clientWidth+1||x.getBoundingClientRect().right>innerWidth).map(x=>x.textContent).join());ok(T+k,await on()===k&&!cut&&await p.$$eval('#ov li',e=>e.length)>3,cut);await p.screenshot({path:`help-${w}-${k}.png`})}
 await p.tap('[data-a=back]');await p.tap('[data-g=night]');await p.tap('[data-a=help]');ok(T+'opens on Night shift',await on()==='night');await p.close()}));
console.log('errors',er);await b.close()})().catch(e=>{console.error('Error:',e.message);process.exit(1)});
