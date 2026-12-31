/* ===== 2. Pixel art ===== */
const mkc=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const shade=(h,f)=>{const n=parseInt(h.slice(1),16),q=v=>clamp(Math.round(v*f),0,255);
 return '#'+((1<<24)|(q(n>>16)<<16)|(q(n>>8&255)<<8)|q(n&255)).toString(16).slice(1)};
function sprite(w,h,fn,line='#0d0b10',hollow=false){
 const c=mkc(w,h),g=c.getContext('2d',{willReadFrequently:true});
 fn((x,y,a,b,col)=>{g.fillStyle=col;g.fillRect(x,y,a,b)});
 if(line){const d=g.getImageData(0,0,w,h),o=new Uint8Array(w*h);
  for(let i=0;i<w*h;i++)o[i]=d.data[i*4+3]>0?1:0;
  if(hollow)g.clearRect(0,0,w,h);
  g.fillStyle=line;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!o[y*w+x]&&((x&&o[y*w+x-1])||(x<w-1&&o[y*w+x+1])||(y&&o[(y-1)*w+x])||(y<h-1&&o[(y+1)*w+x])))g.fillRect(x,y,1,1);}
 return c;
}
function whiten(c){const o=mkc(c.width,c.height),g=o.getContext('2d');g.drawImage(c,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(255,236,214,.66)';g.fillRect(0,0,o.width,o.height);return o}
/* zombie looks. alt holds the shirt color of each variant. Looks never change how a zombie fights. */
const LOOKS={
 cop:{skin:'#8b9f86',hair:'#1c2430',alt:['#26344a','#2c3a46','#1f2c40'],pants:'#1c2430',boot:'#0f1116'},
 camper:{skin:'#93a583',hair:'#4a3020',alt:['#a8402f','#3f6a8a','#b8862b'],pants:'#3f4a5a',boot:'#4a3322'},
 ranger:{skin:'#869a74',hair:'#6a5230',alt:['#6a6a42','#5a6248','#7a6a48'],pants:'#3f4430',boot:'#2a1f16'},
 drown:{skin:'#7fa8a0',hair:'#2a4438',alt:['#3f5a5e','#4a4f5f','#5a5648'],pants:'#2c3c44',boot:'#1a2428'},
 office:{skin:'#8fa27c',hair:'#3a3530',alt:['#c9ccc4','#a9b8cc','#cbb9a0'],pants:'#3d414e',boot:'#1d1b1f'},
 nurse:{skin:'#9aab8c',hair:'#8a5a2c',alt:['#a9d3cf','#d8b0bd','#b6c4e0'],pants:'#8fbab6',boot:'#d8d8d0'},
 mech:{skin:'#7f9670',hair:'#26221f',alt:['#38578f','#5d626a','#7a4a34'],pants:'#2f4878',boot:'#33261c'},
 soldier:{skin:'#869a74',hair:'#2b2a22',alt:['#5f6a3c','#7a7256','#4e5a64'],pants:'#4c5532',boot:'#211d17'},
 patient:{skin:'#a4b096',hair:'#6b6a5a',alt:['#bccdb8','#b4c2d4','#d3cbb4'],pants:'#a4b096',boot:'#8d9a80'},
 punk:{skin:'#8b9f86',hair:'#5fae4a',alt:['#5a3a6e','#34343e','#7a2f3a'],pants:'#2c2f3a',boot:'#17151a'},
 bell:{skin:'#8fa27c',hair:'#2b2520',alt:['#a83038','#2f5a8a','#2f6b4a'],pants:'#26242c',boot:'#17151a'},
 maid:{skin:'#9aab8c',hair:'#3a2a22',alt:['#2b2b34','#4a3550','#33485a'],pants:'#8d9a80',boot:'#1d1b1f'},
 chef:{skin:'#98a886',hair:'#5a4630',alt:['#dcdcd2','#cfd6dc','#dccfc0'],pants:'#4a4d56',boot:'#1d1b1f'}};
const ZSKIN=[1,1.1,.88];
/* hair sits on a 12x11 head whose top left corner is x0,y0 */
function drawHair(R,x0,y0,f,H,style){
 const Hl=shade(H,1.4),Hd=shade(H,.75);if(MOREHAIR[style])return MOREHAIR[style](R,x0,y0,f,H,Hl,Hd);if(style==='Bald'){R(x0+3,y0,4,1,'#ffffff55');return}
 if(style==='Buzz'){R(x0,y0,12,2,Hd);R(x0+2,y0,6,1,H);if(f===1)R(x0,y0,12,7,Hd);if(f===2)R(x0,y0,4,5,Hd);return}
 if(style==='Mohawk'){if(f===2){R(x0+1,y0-4,9,6,H);R(x0,y0-2,3,8,H);R(x0+2,y0-4,6,1,Hl)}else{R(x0+4,y0-4,4,f===1?13:6,H);R(x0+4,y0-4,1,f===1?13:6,Hl)}return}
 if(style==='Curly'){if(f===2){R(x0-2,y0-2,14,6,H);R(x0-2,y0,6,8,H)}else{R(x0-2,y0-2,16,f===1?12:5,H);R(x0-2,y0+2,3,6,H);R(x0+11,y0+2,3,6,H)}R(x0,y0-3,11,2,H);for(let i=0;i<4;i++)R(x0+i*3,y0-2+(i&1),1,1,Hl);return}
 R(x0,y0,12,3,H);R(x0+1,y0-1,9,1,H);R(x0+2,y0,5,1,Hl);R(x0,y0+3,1,3,H);
 if(f===0)R(x0+11,y0+3,1,3,H);if(f===2)R(x0,y0+2,4,5,H);if(f===1){R(x0,y0,12,9,H);R(x0+2,y0+1,4,1,Hl);R(x0+3,y0+4,6,1,Hd)}
 if(style==='Long'){if(f===0){R(x0-1,y0+2,2,12,H);R(x0+11,y0+2,2,12,H)}if(f===1){R(x0-1,y0+2,14,12,H);R(x0+2,y0+4,1,9,Hd);R(x0+8,y0+4,1,9,Hd)}if(f===2){R(x0-1,y0+2,5,12,H);R(x0+1,y0+4,1,9,Hd)}}
 if(style==='Bun'){if(f===2){R(x0-3,y0-2,5,5,H);R(x0-2,y0-2,2,1,Hl)}else{R(x0+3,y0-4,6,4,H);R(x0+4,y0-4,3,1,Hl)}}
}
function drawHat(R,x0,y0,f,hat,own,H){
 const c=own||HATCOL[hat]||'#000000',d=shade(c,.68);drawHat2(R,x0,y0,f,hat,c);
 if(hat==='Cap'){R(x0,y0-2,12,5,c);R(x0+1,y0-2,8,1,shade(c,1.45));if(f===0){R(x0+4,y0-1,4,2,own==='#d8d2c4'?'#8a8474':'#e8e2cf');R(x0,y0+3,12,1,d)}if(f===2)R(x0+9,y0+2,6,2,d);if(f===1)R(x0+4,y0+2,4,1,H||d)}
 if(hat==='Beanie'){R(x0,y0-3,12,3,d);R(x0-1,y0,14,4,c);for(let i=0;i<6;i++)R(x0+i*2+1,y0+1,1,3,d);R(x0+4,y0-5,4,2,'#e8e2cf')}
 if(hat==='Hard hat'){R(x0,y0-3,12,5,'#e0b02e');R(x0+1,y0-3,8,1,'#ffe07a');R(x0+5,y0-4,2,5,'#c08f1c');R(x0-1,y0+2,f===2?16:14,2,'#c08f1c')}
 if(hat==='Cowboy'){R(x0+1,y0-5,10,5,'#8a5a34');R(x0+4,y0-5,4,1,'#5f3c22');R(x0+1,y0-1,10,1,'#3a2514');R(x0-3,y0,18,2,'#a06c42');R(x0-3,y0+1,18,1,'#5f3c22')}
 if(hat==='Santa'){R(x0,y0-3,12,4,'#c8302c');R(x0+2,y0-6,8,3,'#c8302c');R(x0+2,y0-6,5,1,'#ec6a5c');R(x0+9,y0-5,3,3,'#a02420');R(x0+11,y0-3,4,4,'#f6f4ee');R(x0-1,y0+1,14,3,'#f6f4ee');R(x0-1,y0+3,14,1,'#c9cfd8')}
}
function dog(v,fr){
 const i=v*4+fr,A=CH.hound||(CH.hound=[]);if(A[i])return A[i];
 const c=sprite(30,26,R0=>{const R=(x,y,w,h,q)=>R0(x,y+4,w,h,q),s=[0,2,0,-2][fr],D='#2a1512',M='#4a2018',G='#ff8a2a',Y='#ffd86b';
  R(6-s,14,3,6,D);R(19+s,14,3,6,D);R(5,8,17,7,M);R(5,8,17,1,'#6d3222');R(5,14,17,1,D);
  R(8+s,14,3,6,M);R(17-s,14,3,6,M);R(8,10,1,4,G);R(11,10,1,4,G);R(14,10,1,4,G);
  R(20,4,7,7,M);R(26,7,3,3,M);R(21,2,2,3,D);R(24,8,5,1,'#1a0b0a');R(25,9,1,1,'#efe6cf');R(27,9,1,1,'#efe6cf');R(24,5,2,1,Y);R(2,6+(fr&1),4,2,G);R(1,5+(fr&1),2,2,Y);R(9,6,8,2,G);R(11,5-(fr&1),2,1,Y);R(15,5,2,1,Y);
  if(v){R(20,-2,1,5,'#a88a5a');R(18,-3,1,3,'#a88a5a');R(18,-1,3,1,'#a88a5a');R(24,-2,1,5,'#a88a5a');R(26,-3,1,3,'#a88a5a');R(24,-1,3,1,'#a88a5a');R(27,5,3,3,'#ff3b2e')}});
 return A[i]={c:form(c),w:whiten(c)};
}
/* guns, drawn pointing right with the grip near (6,7). The pistol's ejection port, at 8,4, is lighter than the outline, or it looks like a gap in the slide */
const GA={
 pistol:R=>{R(5,4,8,1,'#5d6370');R(5,5,8,1,'#33363f');R(8,4,2,2,'#262933');R(13,5,1,1,'#8b93a3');R(5,6,7,1,'#77704f');R(5,7,2,1,'#77704f');R(4,8,2,2,'#77704f');R(5,7,1,1,'#9a9270');R(4,8,1,2,'#9a9270');R(7,8,2,1,'#77704f');R(8,7,1,1,'#77704f');R(4,10,2,1,'#1b1d23')},
 bolt:R=>{R(0,7,5,4,'#7a4a26');R(0,7,1,4,'#1b1d23');R(3,6,5,3,'#7a4a26');R(7,5,11,3,'#7a4a26');R(5,6,3,1,'#a8703c');R(8,5,10,1,'#a8703c');R(18,5,8,1,'#5d6370');R(7,4,8,1,'#8b93a3');R(8,1,9,2,'#33363f');R(8,1,9,1,'#5d6370');R(16,1,1,2,'#8fc7ff');R(9,3,1,1,'#33363f');R(14,3,1,1,'#33363f');R(8,7,1,3,'#c3cad6')},
 semi:R=>{R(0,7,5,4,'#7a4a26');R(0,7,1,4,'#1b1d23');R(4,6,5,3,'#7a4a26');R(8,5,12,3,'#7a4a26');R(5,6,3,1,'#a8703c');R(8,5,12,1,'#a8703c');R(8,4,7,1,'#8b93a3');R(20,5,5,1,'#5d6370');R(20,7,2,1,'#5d6370');R(23,3,1,2,'#33363f');R(9,8,3,1,'#5d6370')},
 pump:R=>{R(0,7,5,4,'#7a4a26');R(0,7,1,4,'#1b1d23');R(1,7,5,1,'#a8703c');R(5,6,2,3,'#7a4a26');R(6,4,6,4,'#33363f');R(6,4,6,1,'#8b93a3');R(8,5,3,1,'#1b1d23');R(12,4,12,2,'#5d6370');R(12,4,12,1,'#8b93a3');R(12,7,9,1,'#33363f');R(14,6,5,3,'#7a4a26');R(14,6,5,1,'#a8703c');R(15,7,1,2,'#5a3519');R(17,7,1,2,'#5a3519');R(23,3,1,1,'#c3cad6')},
 smg:R=>{R(2,4,1,5,'#33363f');R(3,4,3,2,'#33363f');R(3,4,3,1,'#5d6370');R(6,4,1,2,'#c8453a');R(7,4,4,3,'#33363f');R(7,4,4,1,'#5d6370');R(9,5,1,1,'#c8453a');R(11,4,5,2,'#33363f');R(11,4,5,1,'#8b93a3');R(15,3,1,1,'#33363f');R(16,4,1,1,'#5d6370');R(17,4,2,2,'#33363f');R(17,4,2,1,'#5d6370');R(7,7,2,3,'#33363f');R(7,7,1,3,'#5d6370');R(10,7,2,2,'#5d6370');R(11,9,2,2,'#5d6370');R(10,7,1,2,'#8b93a3');R(11,9,1,2,'#8b93a3');R(11,10,2,1,'#c3cad6')},
 ar:R=>{R(1,4,5,2,'#77704f');R(1,4,5,1,'#9a9270');R(1,6,3,1,'#77704f');R(1,7,2,1,'#77704f');R(6,5,1,2,'#5d6370');R(7,4,4,4,'#33363f');R(7,4,4,1,'#5d6370');R(8,5,2,1,'#1b1d23');for(let x=7;x<17;x+=2)R(x,3,1,1,'#5d6370');R(11,4,6,3,'#33363f');R(12,5,2,1,'#5d6370');R(15,5,1,1,'#5d6370');R(11,4,6,1,'#5d6370');R(17,5,2,1,'#8b93a3');R(19,4,3,2,'#33363f');R(19,4,3,1,'#5d6370');R(7,8,2,2,'#77704f');R(6,10,2,1,'#77704f');R(7,8,1,2,'#9a9270');R(10,8,3,2,'#5d6370');R(11,10,2,2,'#5d6370');R(10,8,1,2,'#8b93a3');R(11,10,1,1,'#8b93a3');R(11,11,2,1,'#77704f')},
 auto:R=>{R(0,5,5,3,'#2a2c33');R(4,4,11,5,'#474c57');R(4,4,11,1,'#7e8696');R(15,4,7,3,'#6b7280');R(15,6,7,1,'#3b3f48');R(10,9,5,3,'#a33327');R(10,9,5,1,'#cf5a49');R(6,9,2,3,'#22252c')},
 lmg:R=>{R(0,4,5,5,'#33363f');R(0,4,1,6,'#1b1d23');R(5,3,11,5,'#33363f');R(5,3,11,1,'#8b93a3');R(16,5,6,2,'#33363f');R(16,4,9,1,'#8b93a3');R(22,5,3,1,'#5d6370');R(24,4,2,2,'#33363f');R(9,8,6,5,'#5a6142');R(9,8,6,1,'#939c6c');R(10,6,5,2,'#d59a22');R(10,6,1,2,'#b5652f');R(12,6,1,2,'#b5652f');R(14,6,1,2,'#b5652f');R(13,1,5,1,'#5d6370');R(13,2,1,1,'#5d6370');R(6,8,2,4,'#33363f')},
 magnum:R=>{R(3,8,2,1,'#a8703c');R(2,9,3,3,'#5a3519');R(2,9,3,1,'#7a4a26');R(5,4,2,4,'#5d6370');R(4,4,1,2,'#8b93a3');R(7,4,4,4,'#8b93a3');R(7,4,4,1,'#c3cad6');R(7,6,4,1,'#5d6370');R(11,4,6,2,'#8b93a3');R(11,4,6,1,'#c3cad6');R(11,6,3,1,'#5d6370');R(15,3,1,1,'#33363f');R(5,9,4,1,'#5d6370');R(7,8,1,1,'#5d6370')},
 nail:R=>{R(3,4,2,3,'#33363f');R(3,4,2,1,'#5d6370');R(5,4,7,3,'#d59a22');R(5,4,7,1,'#f0c25a');R(5,6,7,1,'#a87414');R(12,4,2,3,'#33363f');R(12,4,2,1,'#5d6370');R(14,4,3,2,'#8b93a3');R(14,4,3,1,'#c3cad6');R(17,4,1,2,'#33363f');for(let i=0;i<5;i++){R(12-i,7+i,2,1,'#5d6370');R(12-i,7+i,1,1,'#c3cad6')}R(6,7,2,5,'#33363f');R(6,7,1,4,'#5d6370');R(5,11,4,1,'#33363f');R(8,7,1,1,'#8b93a3')},
 arc:R=>{R(1,5,9,4,'#33363f');R(1,5,9,1,'#8b93a3');R(3,6,5,2,'#2f9c86');R(4,6,3,1,'#6bffd8');R(10,3,2,8,'#b5652f');R(10,3,1,8,'#e39a5a');R(13,4,2,6,'#b5652f');R(13,4,1,6,'#e39a5a');R(12,6,6,1,'#8b93a3');R(16,5,1,4,'#e39a5a');R(18,5,3,3,'#6bffd8');R(19,6,1,1,'#f2efe4');R(5,9,2,4,'#33363f');R(0,6,1,2,'#5d6370')}};
/* how far each gun's muzzle is from the hand that holds it, for the flash */
const REACHG={};for(const k in GA){let m=0;GA[k]((x,y,w)=>m=Math.max(m,x+w));REACHG[k]=m-6}
const gunS={},gunRot={},chalk={};
for(const k in GA){gunS[k]=sprite(28,16,R=>GA[k]((x,y,w,h,c)=>R(x+1,y+1,w,h,c)));chalk[k]=sprite(28,16,R=>GA[k]((x,y,w,h,c)=>R(x+1,y+1,w,h,c)),'#eef3e4',true)}
/* a gun turned to one of 16 directions. m is what is fitted to it */
function gunAt(k,a16,m){
 const key=k+(m?['sight','ext','dmag','grip','crit'].map(q=>m[q]||0).join(''):'')+'.'+a16;if(gunRot[key])return gunRot[key];
 const c=mkc(56,56),g=c.getContext('2d');g.imageSmoothingEnabled=false;g.translate(28,28);g.rotate(a16*TAU/16);
 if(a16>4&&a16<12)g.scale(1,-1);
 g.drawImage(dressed(k,m),-6,-12);return gunRot[key]=c;
}
const DIGB=[[7,5,5,5,7],[2,6,2,2,7],[7,1,7,4,7],[7,1,7,1,7],[5,5,7,1,1],[7,4,7,1,7],[7,4,7,5,7],[7,1,1,2,2],[7,5,7,5,7],[7,5,7,1,7]];
function num(g,n,cx,y,col='#fff4cf'){const s=String(n),x0=Math.round(cx-(s.length*4-1)/2);
 g.fillStyle='#000a';g.fillRect(x0-1,y-1,s.length*4+1,7);g.fillStyle=col;
 for(let i=0;i<s.length;i++)for(let r=0;r<5;r++)for(let b=0;b<3;b++)if(DIGB[+s[i]][r]>>(2-b)&1)g.fillRect(x0+i*4+b,y+r,1,1)}
const XC=['#ff4a3d','#ffd23d','#4fd46a','#4aa8ff','#ff7ad0'];
