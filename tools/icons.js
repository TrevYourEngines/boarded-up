// makes the Home Screen icons from icon.svg. Run after a change to it
const {ROOT,chromium}=require('../tests/lib'),fs=require('fs');
const svg=fs.readFileSync(ROOT+'/icon.svg','utf8');
(async()=>{const b=await chromium.launch(),p=await b.newPage();
// icon.svg shows the middle 36 of a 48-pixel scene. Android can cut a maskable icon to a circle, so that one shows the whole scene
for(const[name,size,view]of[['apple-touch-icon',180],['icon-192',192],['icon-512',512],['icon-maskable',512,'0 0 48 48']]){await p.setViewportSize({width:size,height:size});
 await p.setContent(`<body style="margin:0;background:#14161f;display:grid;place-items:center;height:100vh">${svg.replace('<svg ',`<svg width="${size}" height="${size}" `).replace('6 6 36 36',view||'6 6 36 36')}`);await p.screenshot({path:`${ROOT}/${name}.png`})}
await b.close()})();
