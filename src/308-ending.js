/* ===== 5s. Daybreak's first ending: the radio on the tower, the days until the helicopter, the last night and the way out. =====
   The tower opens on the morning of ENDING.day. The radio stands on its third floor and takes fuel from your pack. The call sets S.camp.due, the day whose night is the last one.
   S.camp.call is the day somebody answered, 0 before that. From then on every attack is bigger, and the last night has five waves, at every window. */
const ENDING={day:5,floor:2,fuel:2,wait:10,swarm:.7,waves:5,last:1.15,half:5};
/* nights left, tonight included. 0 without a call */
const nightsLeft=()=>{const C=S.camp;return C&&C.due?Math.max(1,C.due-C.day+1):0},lastNight=()=>!!S.camp&&nightsLeft()===1&&S.camp.day>0,placeOpen=k=>k!=='tower'||S.camp.day>=ENDING.day;
const leftText=()=>{const n=nightsLeft();return!n?'':n<2?'Last night':n+' nights left'},waves=()=>lastNight()?ENDING.waves:3;
/* how many more come because of what walks towards the house */
const swarm=()=>S.camp.due?Math.round(ENDING.swarm*(ENDING.wait+1-nightsLeft())):0;
/* the fuel for the radio goes along by itself, if there is enough at home */
const radioFuel=()=>!S.camp.call&&S.camp.fuel>=ENDING.fuel?ENDING.fuel:0;
/* the radio itself, on a desk of the third floor */
const RADIOAT=[18,5.5];
const radioHere=()=>{const C=S.camp;return!!C&&C.step==='trip'&&!!C.trip&&C.trip.k==='tower'&&C.trip.f===ENDING.floor};
function radioInfo(){
 if(!radioHere()||S.camp.call||hyp(RADIOAT[0]*TS-S.p.x,RADIOAT[1]*TS-S.p.y)>50)return null;const n=S.camp.trip.pack.fuel||0;
 return{t:'Start the radio',sub:n<ENDING.fuel?'Bring '+ENDING.fuel+' fuel':'',bill:[['Fuel',ENDING.fuel,n]],ok:n>=ENDING.fuel,go:callOut};
}
function callOut(){const C=S.camp,P=C.trip.pack;if(C.call||!(P.fuel>=ENDING.fuel))return;P.fuel-=ENDING.fuel;C.call=C.day;C.due=C.day+ENDING.wait;S.quiet=CAMP.quiet;sfx('hum');for(const o of FXP.fl)o.on=false;playScene('call')}
function drawRadio(ox,oy){
 if(!radioHere())return;const X=RADIOAT[0]*TS-15-ox|0,Y=RADIOAT[1]*TS-44-oy|0,R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(X+x,Y+y,w,h)},on=!!S.camp.call;
 R(24,-16,2,18,'#0d0b10');R(25,-15,1,16,'#c9cfd8');R(0,0,30,19,'#0d0b10');R(1,1,28,17,'#4f5a48');R(1,1,28,2,'#7d8a70');R(3,5,12,10,'#1c2026');for(let i=0;i<4;i++)R(4,6+i*2,10,1,'#3a4048');R(17,5,10,5,on?'#ffb14a':'#2a2018');if(on)R(18+(S.t*3|0)%8,5,1,5,'#fff3b8');R(18,12,3,3,'#c9cfd8');R(23,12,3,3,'#c23b2c');
}
/* a light on it, blinking until somebody has answered */
function radioGlow(ox,oy){if(!radioHere())return;const on=!!S.camp.call,x=RADIOAT[0]*TS+8-ox|0,y=RADIOAT[1]*TS-37-oy|0;if(on||(S.t*2|0)&1){spot(on?'#ffb14a':'#ff5a4a',x,y,on?22:16,.4);g.globalAlpha=1}}
/* ----- mornings with a scene of their own: the tower opens, halfway, the last day, and what Marta says about the red scarf, on the first free morning from day 4 on. That one waits if somebody has just died ----- */
function newsScene(sad){const C=S.camp,n=nightsLeft(),k=n===1?'lastday':n===ENDING.half?'half':C.day>=ENDING.day&&!C.call&&!C.told.mast?'mast':C.day>3&&!sad&&!C.told.scarf&&talker(MARTA)?'scarf':'';if(!k||C.told[k])return'';C.told[k]=1;return k}
/* what the morning says about it */
const outsideText=()=>{const C=S.camp,n=nightsLeft();return n===1?'The helicopter comes at sunrise. Tonight they all come, at every window.':n?`${n} nights until the helicopter. Every attack is bigger than the last.`:C.day>=ENDING.day?'There is a radio on floor '+(ENDING.floor+1)+` of the tower. It needs ${ENDING.fuel} fuel.`:''};
/* the last night begins from the day, and nobody goes out */
function startLast(){mode='play';screen();acc=0;S.camp.step='day';toRaid();playScene('final')}
/* ----- the sun is up on the last morning ----- */
function rescued(){
 const C=S.camp,n=C.day+1;C.won=true;C.kills=S.kills;C.day=n;S.camp.trip=null;S.pair.folk=S.pair.folk.filter(q=>!q.gone);for(const q of S.pair.folk){q.dead=false;q.to=null;q.hp=Math.max(q.hp,1)}
 S.sun=0;S.phase='day';campLight();MP.amb=.62;if(n>campBest()){S.record=true;try{localStorage.setItem('bu_dawn_best',n)}catch(e){}}
 const out=aliveFolk().length;if(out>campOut())try{localStorage.setItem('bu_dawn_out',out)}catch(e){}award('rescue');playScene('rescue',flownOut);
}
const campOut=()=>{try{return+localStorage.getItem('bu_dawn_out')||0}catch(e){return 0}};
function flownOut(){S.fly=S.fly||{n:3,t:9};S.fly.n=3;S.fly.t=Math.max(S.fly.t,2.2);mode='dead';saveAch();campDrop();deadAt=performance.now()-1400;screen('dead');render()}
/* the end screen: everybody by name */
function campWon(){
 const C=S.camp,row=(q,on)=>`<span class="${on?'on':'off'}">${q.i===C.me&&!q.i?'You':q.i===C.me?q.n+' (you)':q.i?q.n:'Your friend'}</span>`,all=C.folk.map((f,i)=>({f,i,...FOLK[i]})).filter(q=>q.f.met),live=all.filter(q=>q.f.alive),dead=all.filter(q=>!q.f.alive);
 return`<h1>You made it out</h1>${S.record?'<p class="rec">Your longest yet!</p>':''}${gotNow()}<p class="lab">On the helicopter</p><div class="names">${live.map(q=>row(q,true)).join('')}</div>${dead.length?`<p class="lab">Left behind</p><div class="names">${dead.map(q=>row(q,false)).join('')}</div>`:'<p class="have">Nobody was left behind.</p>'}<div class="st"><span>Nights</span><b>${C.day}</b><span>Most people flown out</span><b>${campOut()}</b><span>Kills</span><b>${S.kills}</b></div>${btn('start','Play again')}${btn('quit','Main menu',1)}`;
}
/* ----- the picture of the rescue: the hospital's street from the start screen at sunrise. S.fly.n 1: it comes down, 2: everybody walks over and gets in, 3: it leaves ----- */
const FLYT=[0,5,4.5,7];
let flyC=null;
function drawHeli(g,x,y,t){
 const R=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x+a),Math.round(y+b),w,h)};
 /* tail, then the body from the nose on the left */
 R(20,-34,52,9,INK);R(20,-33,51,7,'#46583f');R(20,-33,51,2,'#6d8560');R(66,-50,9,24,INK);R(67,-49,7,22,'#46583f');R(67,-49,7,3,'#c23b2c');
 for(const[i,a,w]of[[0,-18,40],[1,-24,50],[2,-28,56],[3,-31,60],[4,-33,62],[5,-34,63],[6,-34,63],[7,-33,61],[8,-31,58],[9,-27,52]]){R(a-1,-44+i*4,w+2,5,INK)}
 for(const[i,a,w]of[[0,-17,38],[1,-23,48],[2,-27,54],[3,-30,58],[4,-32,60],[5,-33,61],[6,-33,61],[7,-32,59],[8,-30,56]])R(a,-43+i*4,w,4,i<1?'#6d8560':i<6?'#56694c':'#3f5038');
 /* glass, the open door, a red cross */
 R(-27,-36,17,13,INK);R(-26,-35,15,11,'#8fd0e8');R(-26,-35,15,3,'#dff6ff');R(-18,-35,2,11,'#3f5038');R(-6,-37,19,25,INK);R(-5,-36,17,23,'#241d1c');R(-5,-15,17,2,'#c9a04e');R(18,-30,9,9,'#ece6d4');R(21,-29,3,7,'#c23b2c');R(19,-27,7,3,'#c23b2c');
 /* skids and rotors */
 R(-14,-7,3,6,INK);R(12,-7,3,6,INK);R(-26,-2,50,3,INK);R(-26,-2,50,1,'#8a939c');R(-2,-51,6,8,INK);const q=(t*19|0)%4,w=[74,52,18,46][q];g.globalAlpha=.85;R(1-w,-53,w*2,2,'#20242c');g.globalAlpha=.25;R(-75,-53,152,2,'#dfe6ec');g.globalAlpha=1;const v=(t*23|0)&1;R(v?62:69,v?-46:-53,v?17:3,v?3:17,'#20242c');
 if((t*2|0)&1)R(70,-53,3,3,'#ff4a3a');
}
function paintRescue(cv,w,h){
 if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}const F=S.fly,t=F.t,n=F.n,q=clamp(t/FLYT[n],0,1),gy=Math.round(h*.56),A=streetArt(w,h,gy),G=cv.getContext('2d'),m=w>>1,cam=(A.pitch>>1)-m,R=pen(G),ease=smooth(q);
 G.setTransform(1,0,0,1,0,0);G.globalAlpha=1;G.imageSmoothingEnabled=false;G.drawImage(A.dawn,0,0);{const X=Math.round(m*1.6),Y=Math.round(gy-40-(n-1)*5-q*5);dots(G,X,Y,38,38,'#ffd98a',.2);for(let y=-12;y<12;y++){const k=Math.sqrt(144-(y+.5)**2)|0;R(X-k,Y+y,k*2,1,y<-4?'#fff3c4':'#ffe08a')}}
 G.drawImage(A.far,0,0);G.drawImage(A.st.c,-cam,0);stoveSmoke(G,A.st.at[0].cx-cam,gy,F.t0+t);
 /* where it stands, and where it is now */
 const lx=m+Math.min(18,w*.08),ly=gy+Math.min(74,(h-gy)*.5)|0,x=n===1?lx+(1-ease)*w*.9:n===3?lx-q*q*w*1.05:lx,up=n===1?(1-ease)*(gy*.75):n===3?smooth(Math.min(1,q*1.5))*(gy*.8):0,y=ly-up+(up>2?Math.sin(t*2.2)*2:0),low=clamp(1-up/90,0,1);
 /* dust off the street */
 if(low>0)for(let i=0;i<46;i++){const k=(F.t0+t)*1.5+i*.37,a=k%1,d=(i&1?1:-1)*(14+a*(70+i%5*9));G.globalAlpha=(1-a)*.5*low;R(lx+d,ly+2-a*(i%7)*3+i%4*3,2+a*4,2+a*3,i%3?'#cbb596':'#a8927a')}G.globalAlpha=1;
 G.globalAlpha=.4*(low*.7+.3);R(x-40,ly+1,92,5,'#000');G.globalAlpha=1;
 /* everybody who lived, walking over one after the other. Whoever is in is gone from the street */
 const l=aliveFolk(),man=(p,i)=>{const wait=[m-34-(i>>1)*21+(i&1?10:0),gy+16+(i%3)*7],door=[x+3,ly-3],k=n===1?0:clamp((t-.3-i*.42)/1.7,0,1);if(n===3||k>=1)return;const X=wait[0]+(door[0]-wait[0])*k,Y=wait[1]+(door[1]-wait[1])*k;G.globalAlpha=.4;R(X-8,Y-2,16,4,'#000');G.globalAlpha=1;G.drawImage(chr(p.v<0?'player':'friend',Math.max(0,p.v),k>0?2:0,k>0?(t*16|0)&7:0,{still:k<=0,breath:(t*1.3+i|0)&1}).c,Math.round(X-PX),Math.round(Y-PY))};
 /* whoever gets in passes in front of it */if(n<2)l.forEach(man);drawHeli(G,x,y,F.t0+t);if(n===2)l.forEach(man);
}
/* in the middle of a scene, or behind the end screen */
function drawRescue(){if(!S.fly)return false;flyC=flyC||mkc(8,8);const k=Math.max(1,Math.round(Math.min(CW,CH_)/200)),w=Math.ceil(CW/k),h=Math.ceil(CH_/k);paintRescue(flyC,w,h);ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=false;ctx.drawImage(flyC,0,0,w*k*DPR,h*k*DPR);return true}
