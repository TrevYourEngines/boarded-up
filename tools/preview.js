// makes preview.png, the picture shown when someone shares the link. Run after a change to the start screen
const {GAME,ROOT,chromium}=require('../tests/lib');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1200,height:630}});await p.goto(GAME);await p.addStyleTag({content:'#ov .home{visibility:hidden;padding:0;height:90px}#ov .home>*{display:none}'});await p.evaluate(()=>dispatchEvent(new Event('resize')));await p.waitForTimeout(1500);await p.screenshot({path:ROOT+'/preview.png'});await b.close()})();
