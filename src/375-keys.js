/* ===== 9e. The keys: what each does, their screen, and changing them. Which key does what is in CFG.keys, by its place on the keyboard ===== */
/* the arrows and Escape always work, so nobody can lock themselves out */
const ARROW={ArrowUp:'w',ArrowLeft:'a',ArrowDown:'s',ArrowRight:'d'},MOVES={up:'w',left:'a',down:'s',right:'d'};
const KEYS=[['up','Move up'],['left','Move left'],['down','Move down'],['right','Move right'],['reload','Reload'],['nade','Grenade'],['gun1','First gun'],['gun2','Second gun'],['swap','Swap guns'],['use','Use or buy'],['pause','Pause'],['mute','Sound on or off']];
const DOES={reload:()=>mode==='play'&&reload(),nade:throwNade,gun1:()=>takeGun(0),gun2:()=>takeGun(1),swap:()=>mode==='play'&&swap(),use,pause,mute:flipMute};
const keyDoes=code=>Object.keys(DEFKEYS).find(k=>CFG.keys[k]===code);
const PLAIN={ShiftLeft:'Left Shift',ShiftRight:'Right Shift',Backquote:'`',Minus:'-',Equal:'=',BracketLeft:'[',BracketRight:']',Backslash:'\\',Semicolon:';',Quote:"'",Comma:',',Period:'.',Slash:'/',CapsLock:'Caps Lock'};
const keyName=k=>{const c=CFG.keys[k];return PLAIN[c]||c.replace(/^(Key|Digit)/,'').replace(/^Numpad/,'Num ')};
/* Ctrl, Alt and the Windows key belong to the browser: Ctrl with W would close the page */
const canBind=c=>!!c&&!/^(Arrow|Escape|Control|Alt|Meta|OS|F\d|ContextMenu|Unidentified)/.test(c);
/* takes one of your two guns in hand. A fuse you carry is put down first, as with Swap */
function takeGun(i){if(mode!=='play'||!S.guns[i])return;dropFuse();if(i!==S.cur)swap()}
let wheelAt=0;
addEventListener('wheel',e=>{if(mode!=='play'||e.ctrlKey||!e.deltaY||e.timeStamp-wheelAt<220)return;wheelAt=e.timeStamp;if(!holding())swap()},{passive:true});
/* the small caps on the buttons in the corner */
const capKeys=()=>{for(const[id,k]of[['use','use'],['bpack','use'],['bgren','nade'],['bswap','swap']])$(id).dataset.k=keyName(k)};
let waitKey='';
const keysScreen=()=>`<h1>Mouse and keyboard</h1>`+['mouse','reload'].map(k=>toggle(HANDS.find(q=>q[0]===k))).join('')+
 `<p id="keysay" role="status">${waitKey?'Press a key for '+KEYS.find(q=>q[0]===waitKey)[1]+'. Esc leaves it as it was.':'Pick a key to change it.'}</p><div class="binds">${KEYS.map(([k,n])=>`<button data-key="${k}" aria-pressed="${k===waitKey}"><span>${n}</span><kbd>${k===waitKey?'...':keyName(k)}</kbd></button>`).join('')}`+
 `<div><span>Shoot</span><kbd>Left click</kbd></div><div><span>Grenade</span><kbd>Right click</kbd></div><div><span>Swap guns</span><kbd>Wheel</kbd></div><div><span>Pause</span><kbd>Esc</kbd></div></div>`+
 `<div class="row">${btn('defkeys','Standard keys',1)}${btn('back','Done')}</div>`;
function showKeys(){const o=$('ov'),y=o.scrollTop;screen('keys');o.scrollTop=y}
function askKey(k){waitKey=waitKey===k?'':k;showKeys()}
/* a key that is taken trades places, so every action always has one */
function bindKey(k,code){const old=keyDoes(code);if(old)CFG.keys[old]=CFG.keys[k];CFG.keys[k]=code;saveCfg();capKeys()}
addEventListener('keydown',e=>{
 if(!waitKey)return;if(scr!=='keys'){waitKey='';return}e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;
 if(e.code==='Escape'){waitKey='';return showKeys()}if(!canBind(e.code)){$('keysay').textContent='That key can\'t be used. Press another one.';return}
 bindKey(waitKey,e.code);waitKey='';sfx('buy');showKeys();
},true);
