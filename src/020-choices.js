/* ===== 1b. Player choices. Looks and settings never change the rules, so best rounds stay comparable. ===== */
/* saves keep the place of each choice in its list, so add new ones at the end */
const OPT={
 body:['Male','Female'],
 skin:['#f3cfae','#e2ab7f','#c98d5f','#a06a42','#7a4c2e','#573622'],
 hair:['#5b3a22','#26201e','#d9b25a','#a8482a','#a9a9a6','#3f7fc0','#d56a9c','#4f9a5a','#8a5ac0','#e8e4da','#d9782a','#2f9c94','#6e2a24','#94683c'],
 style:['Short','Long','Bun','Curly','Mohawk','Buzz','Bald','Ponytail','Braids','Afro','Slicked back'],
 beard:['None','Stubble','Mustache','Beard'],
 worn:['None','Glasses','Sunglasses','Eyepatch','Bandana'],
 cut:['Jacket','Hoodie','Plaid shirt','Tank top','Leather vest','Raincoat','Police vest'],
 top:['#b5352c','#2f5f9c','#3c7a48','#34343e','#c9962c','#6a4390','#2a8a88','#d8d2c4'],
 pants:['#3b558c','#33343c','#6b5a3c','#55603a','#7a3a34'],
 pack:['#6b7b3e','#8a6a42','#a83a34','#3a5f94','#c9962c','','#2f6b45','#6a4390','#2a8a88','#34343e','#d56a9c','#d8d2c4','#d9782a','#7d828c'],
 hat:['None','Cap','Beanie','Hard hat','Cowboy','Santa','Headband','Helmet','Bucket hat','Crown'],
 hatc:['','#b5352c','#2f5f9c','#3c7a48','#34343e','#c9962c','#6a4390','#2a8a88','#d8d2c4']};
const LABEL={body:'Body',skin:'Skin',beard:'Beard',worn:'On the face',style:'Hair style',hair:'Hair color',cut:'Top',top:'Top color',pants:'Pants',pack:'Backpack',hat:'Hat',hatc:'Hat color'};
/* the tabs of the character screen, and the choices that show as pictures */
const LOOKTABS={Body:['body','skin'],Face:['beard','worn'],Hair:['style','hair'],Clothes:['cut','top','pants','pack'],Hats:['hat','hatc']},PICS=['body','beard','worn','style','cut','hat'];
const NAMES={skin:['Porcelain','Tan','Amber','Brown','Umber','Deep brown'],hair:['Brown','Black','Blonde','Red','Gray','Blue','Pink','Green','Purple','White','Orange','Teal','Auburn','Light brown'],top:['Red','Blue','Green','Black','Mustard','Purple','Teal','Cream'],pants:['Denim','Charcoal','Khaki','Olive','Rust'],pack:['Olive','Tan','Red','Blue','Mustard','None','Green','Purple','Teal','Black','Pink','Cream','Orange','Gray'],hatc:['Usual','Red','Blue','Green','Black','Mustard','Purple','Teal','Cream']};
/* where the keys start out. 375-keys.js lets a player change them */
const DEFKEYS={up:'KeyW',left:'KeyA',down:'KeyS',right:'KeyD',reload:'KeyR',nade:'KeyQ',gun1:'Digit1',gun2:'Digit2',swap:'KeyX',use:'KeyE',pause:'KeyP',mute:'KeyM'};
const CFG={keys:{...DEFKEYS},look:{body:0,skin:1,hair:0,style:0,beard:0,worn:0,cut:0,top:0,pants:0,pack:0,hat:0,hatc:0},vol:7,shake:true,fx:true,blood:true,left:false,holiday:false,twin:false,mouse:true,reload:true,wide:false,air:true,map:'hotel',mode:'night'};
function readCfg(o){for(const k in CFG.look){const v=o.look&&o.look[k];if(Number.isInteger(v)&&v>=0&&v<OPT[k].length)CFG.look[k]=v}
 for(const k of['shake','fx','blood','left','holiday','twin','mouse','reload','wide','air'])if(typeof o[k]==='boolean')CFG[k]=o[k];if(o.keys){const n={...DEFKEYS};for(const k in n)if(/^\w{2,20}$/.test(o.keys[k]))n[k]=o.keys[k];if(new Set(Object.values(n)).size===Object.keys(n).length)CFG.keys=n}if(typeof o.map==='string')CFG.map0=o.map;if(typeof o.mode==='string')CFG.mode0=o.mode;if(o.vol>=0&&o.vol<=10)CFG.vol=+o.vol}
try{readCfg(JSON.parse(localStorage.getItem('bu_cfg'))||{})}catch(e){}
const saveCfg=()=>{try{localStorage.setItem('bu_cfg',JSON.stringify({...CFG,at:Date.now()}))}catch(e){}};
