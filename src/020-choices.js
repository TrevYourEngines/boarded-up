/* ===== 1b. Player choices. Looks and settings never change the rules, so best rounds stay comparable. ===== */
const OPT={
 skin:['#f3cfae','#e2ab7f','#c98d5f','#a06a42','#7a4c2e','#573622'],
 hair:['#5b3a22','#26201e','#d9b25a','#a8482a','#a9a9a6','#3f7fc0','#d56a9c'],
 style:['Short','Long','Bun','Curly','Mohawk','Buzz','Bald'],
 top:['#b5352c','#2f5f9c','#3c7a48','#34343e','#c9962c','#6a4390','#2a8a88','#d8d2c4'],
 pants:['#3b558c','#33343c','#6b5a3c','#55603a','#7a3a34'],
 pack:['#6b7b3e','#8a6a42','#a83a34','#3a5f94','#c9962c',''],
 hat:['None','Cap','Beanie','Hard hat','Cowboy','Santa']};
const LABEL={skin:'Skin',style:'Hair style',hair:'Hair color',hat:'Hat',top:'Jacket',pants:'Pants',pack:'Backpack'};
const NAMES={skin:['Porcelain','Tan','Amber','Brown','Umber','Deep brown'],hair:['Brown','Black','Blonde','Red','Gray','Blue','Pink'],top:['Red','Blue','Green','Black','Mustard','Purple','Teal','Cream'],pants:['Denim','Charcoal','Khaki','Olive','Rust'],pack:['Olive','Tan','Red','Blue','Mustard','None']};
/* where the keys start out. 375-keys.js lets a player change them */
const DEFKEYS={up:'KeyW',left:'KeyA',down:'KeyS',right:'KeyD',reload:'KeyR',nade:'KeyQ',gun1:'Digit1',gun2:'Digit2',swap:'KeyX',use:'KeyE',pause:'KeyP',mute:'KeyM'};
const CFG={keys:{...DEFKEYS},look:{skin:1,hair:0,style:0,top:0,pants:0,pack:0,hat:0},vol:7,shake:true,fx:true,blood:true,left:false,holiday:false,twin:false,mouse:true,reload:true,wide:false,air:true,map:'hotel',mode:'night'};
function readCfg(o){for(const k in CFG.look){const v=o.look&&o.look[k];if(Number.isInteger(v)&&v>=0&&v<OPT[k].length)CFG.look[k]=v}
 for(const k of['shake','fx','blood','left','holiday','twin','mouse','reload','wide','air'])if(typeof o[k]==='boolean')CFG[k]=o[k];if(o.keys){const n={...DEFKEYS};for(const k in n)if(/^\w{2,20}$/.test(o.keys[k]))n[k]=o.keys[k];if(new Set(Object.values(n)).size===Object.keys(n).length)CFG.keys=n}if(typeof o.map==='string')CFG.map0=o.map;if(typeof o.mode==='string')CFG.mode0=o.mode;if(o.vol>=0&&o.vol<=10)CFG.vol=+o.vol}
try{readCfg(JSON.parse(localStorage.getItem('bu_cfg'))||{})}catch(e){}
const saveCfg=()=>{try{localStorage.setItem('bu_cfg',JSON.stringify({...CFG,at:Date.now()}))}catch(e){}};
