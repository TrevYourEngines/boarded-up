/* ===== 9e. The character screen. The character stays in view, and one tab of choices shows at a time (LOOKTABS).
   A choice of shape shows as a picture of your own character with it on. ===== */
let lookTab='Body';
/* which part of the PW by PH figure a picture shows: x, y, width, height and how many times larger. Everything else shows the head */
const CROP={body:[8,14,32,36,2],cut:[11,24,26,19,2],beard:[14,15,20,15,3],worn:[14,15,20,15,3]},HEAD=[10,8,28,20,2];
const lookOpt=q=>{const pic=PICS.includes(q),[,,w,h,z]=CROP[q]||HEAD;
 return`<div class="opt" id="o-${q}"><b id="l-${q}">${LABEL[q]}</b><div role="group" aria-labelledby="l-${q}"${pic?' class="pics"':' class="sws"'}>`+OPT[q].map((v,i)=>`<button data-o="${q}" data-i="${i}" aria-pressed="false"`+(pic?`><canvas width="${w}" height="${h}" style="width:${w*z}px"></canvas><span>${v}</span>`:v?` class="sw" style="background:${v}" aria-label="${NAMES[q][i]}">`:`>${NAMES[q][i]}`)+'</button>').join('')+'</div></div>'};
const lookScreen=()=>`<div class="me"><button class="pv" data-a="turn" aria-label="Turn around"><canvas id="prev" width="44" height="46"></canvas></button><div><h1>Character</h1>${btn('random','Randomize',1)}${btn('back','Done')}</div></div>`+
 `<div class="wear"><div class="lt" role="group" aria-label="What to change">${Object.keys(LOOKTABS).map(t=>`<button data-lt="${t}" aria-pressed="${t===lookTab}">${t}</button>`).join('')}</div><div class="opts">${LOOKTABS[lookTab].map(lookOpt).join('')}</div></div>`;
/* brings the open tab up to date with the look */
function showLook(){
 const L=CFG.look;
 for(const b of document.querySelectorAll('#ov [data-o]')){const q=b.dataset.o,i=+b.dataset.i,c=b.querySelector('canvas');b.setAttribute('aria-pressed',L[q]===i);if(!c)continue;
  /* a hat would hide the hair you are choosing, and a backpack the top */
  const o={...L,[q]:i};if(q==='style')o.hat=0;const g=c.getContext('2d'),[x,y]=CROP[q]||HEAD;g.clearRect(0,0,c.width,c.height);g.drawImage(lookPic(o),-x,-y)}
 const h=$('o-hatc');if(h)h.hidden=!HATCOL[OPT.hat[L.hat]];
}
/* every choice is as likely as the next, except that most people have nothing on their face, and women no beard */
function randomLook(){const L=CFG.look;for(const k in L)L[k]=ri(OPT[k].length);if(L.body===1)L.beard=0;if(Math.random()<.6)L.worn=0}
