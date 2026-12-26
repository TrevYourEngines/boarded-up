// makes the Home Screen icons from icon.svg. Run after a change to it
const {ROOT,chromium}=require('../tests/lib'),fs=require('fs');
const svg=fs.readFileSync(ROOT+'/icon.svg','utf8');
(async()=>{const b=await chromium.launch(),p=await b.newPage();
// Android can cut a maskable icon to a circle, so its picture is smaller
for(const[name,size,part]of[['apple-touch-icon',180,1],['icon-192',192,1],['icon-512',512,1],['icon-maskable',512,.75]]){await p.setViewportSize({width:size,height:size});
 await p.setContent(`<body style="margin:0;background:#14161f;display:grid;place-items:center;height:100vh">${svg.replace('<svg ',`<svg width="${size*part}" height="${size*part}" `)}`);await p.screenshot({path:`${ROOT}/${name}.png`})}
await b.close()})();
