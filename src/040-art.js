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
/* one character frame: k 'player' or a LOOKS key; f 0 down, 1 up, 2 side; fr walk frame; L colors. hold leaves out the right hand from behind, for carry to draw it on a gun */
function drawChar(R,k,f,fr,L,hat,hold,bare){
 const z=k!=='player'&&k!=='friend',b=z?[0,1,1,0][fr]:[0,-1,0,-1][fr]+1,st=[0,1,0,-1][fr];
 const T=(h,x,y,w,hh)=>{R(x,y,w,hh,h);R(x,y,1,hh,shade(h,1.22));R(x+w-1,y,1,hh,shade(h,.7));R(x,y+hh-1,w,1,shade(h,.75))};
 const her=L.body==='Female',arm=k==='player'?sleeve(L):L.top;
 const S=L.skin,Sd=shade(S,.74),Sl=shade(S,1.18),blood=CFG.blood?'#7a1f1c':'#4a4c3c',deep=CFG.blood?'#3a1414':'#33352a';
 /* legs */
 if(f<2){
  const l=st===1?2:0,r=st===-1?2:0;
  T(L.pants,7,20,4,7-l);R(7,26-l,4,3,L.boot);R(7,26-l,1,2,shade(L.boot,1.6));
  T(L.pants,13,20,4,7-r);R(13,26-r,4,3,L.boot);R(13,26-r,1,2,shade(L.boot,1.6));
  if(z)R(14,23-r,2,2,Sd);
 }else{
  T(shade(L.pants,.75),10-st*3,20,4,7);R(10-st*3,26,5,3,shade(L.boot,.8));
  T(L.pants,10+st*3,20,4,7);R(10+st*3,26,6,3,L.boot);R(10+st*3,26,5,1,shade(L.boot,1.6));
  if(z)R(11+st*3,23,2,2,Sd);
 }
 /* far arm */
 if(z&&f===2){T(Sd,14,14+b,7,3);R(20,14+b,2,3,S)}
 if(!z&&f===1){const n=her?6:7,m=her?2:3;T(arm,4,13+b,3,n);R(4,19+b,m,2,S);T(arm,17,13+b,3,hold?5:n);if(!hold)R(20-m,19+b,m,2,S)}
 /* torso */
 if(k==='player'){
  drawBehind(R,T,f,b,L);
  const B=her?slim(R,f,b):R,U=(h,x,y,w,hh)=>{B(x,y,w,hh,h);B(x,y,1,hh,shade(h,1.22));B(x+w-1,y,1,hh,shade(h,.7));B(x,y+hh-1,w,1,shade(h,.75))},P=L.pack;
  U(L.top,her?f===2?8:7:6,12+b,her?f===2?8:10:12,10);B(7,12+b,10,1,shade(L.top,1.25));
  if(L.cut!=='Jacket')drawTop(B,U,f,b,L);
  else{
   if(f===0){B(10,12+b,4,9,'#ece7dc');B(11,14+b,2,1,'#c9c3b4');B(9,12+b,1,9,shade(L.top,.6));B(14,12+b,1,9,shade(L.top,.6));B(6,20+b,12,1,'#2a2320');B(11,20+b,2,1,'#c7a24a');if(P){B(8,13+b,1,6,shade(P,.8));B(15,13+b,1,6,shade(P,.8))}}
   if(f===1){if(P){T(P,7,12+b,10,9);R(8,16+b,8,4,shade(P,.78));R(11,16+b,2,2,'#c7a24a');R(8,13+b,8,1,shade(P,1.3))}else{B(11,13+b,1,8,shade(L.top,.7));B(6,20+b,12,1,'#2a2320')}}
   if(f===2){B(14,12+b,3,9,'#ece7dc');B(9,20+b,9,1,'#2a2320')}
  }
  if(f===2&&P&&L.cut==='Jacket'){T(P,4,12+b,5,9);R(4,16+b,4,3,shade(P,.78))}
 }else{
 T(L.top,6,12+b,12,k==='nurse'||k==='patient'||k==='maid'?12:10);
 R(7,12+b,10,1,shade(L.top,1.25));}
 if(k==='office'){
  if(f!==1){const x=f?14:11;R(x,12+b,2,7,'#9b2a2a');R(x,15+b,1,2,'#c94a40');R(x-1,12+b,4,1,'#eceee6')}
  R(7,17+b,3,3,blood);R(6,21+b,12,1,'#1d1b1f');
 }else if(k==='nurse'){
  if(f!==1){R(f?13:14,14+b,3,1,'#2f7f86');R(f?14:15,13+b,1,3,'#2f7f86');R(8,18+b,4,3,blood)}
  R(6,17+b,12,1,shade(L.top,.78));
 }else if(k==='mech'){
  R(6,12+b,12,3,'#c9823a');R(8,12+b,2,4,shade(L.top,1.1));R(14,12+b,2,4,shade(L.top,1.1));
  if(f!==1){R(10,16+b,5,3,shade(L.top,1.3));R(11,16+b,3,1,'#d8d4c4')}R(7,18+b,3,2,shade(L.top,.5));
 }else if(k==='soldier'){
  R(8,14+b,3,2,shade(L.top,.76));R(13,17+b,3,2,shade(L.top,1.22));R(6,20+b,12,1,'#2b2616');R(7,17+b,2,3,shade(L.top,.66));R(15,17+b,2,3,shade(L.top,.66));
 }else if(k==='patient'){
  for(let i=0;i<4;i++)R(7+i*3,14+b+(i&1)*3,1,1,shade(L.top,.7));if(f===1){R(11,12+b,2,11,Sd);R(10,15+b,4,1,'#e8e8de')}else R(8,19+b,3,2,blood);
 }else if(k==='bell'){
  R(6,12+b,12,1,'#e0b84e');R(6,20+b,12,1,'#e0b84e');if(f!==1)for(let i=0;i<3;i++){R(f?13:9,14+b+i*2,1,1,'#ffd257');R(f?16:14,14+b+i*2,1,1,'#ffd257')}R(6,13+b,1,3,'#e0b84e');R(17,13+b,1,3,'#e0b84e');R(8,18+b,2,2,blood);
 }else if(k==='cop'){
  R(6,20+b,12,2,'#0f1116');R(7,13+b,10,6,'#3a4658');R(7,13+b,10,1,'#566880');if(f!==1){R(f?13:8,14+b,2,3,'#ffd257');R(9,17+b,3,2,blood)}else R(8,15+b,8,2,'#e8e4d8');
 }else if(k==='camper'){
  for(let i=0;i<3;i++){R(6,14+b+i*3,12,1,shade(L.top,.6));R(8+i*4,12+b,1,10,shade(L.top,.7))}if(f===1){R(7,12+b,10,9,'#5a6a3a');R(8,13+b,8,2,'#7a8a52');R(9,17+b,6,3,'#43502b')}else R(9,18+b,3,3,blood);
 }else if(k==='ranger'){
  R(6,20+b,12,2,'#3a2a1a');if(f!==1){R(f?14:13,14+b,3,3,'#ffd257');R(8,14+b,3,2,shade(L.top,.7));R(8,17+b,3,3,blood)}R(6,12+b,12,1,shade(L.top,1.4));
 }else if(k==='drown'){
  R(8,12+b,2,7,'#3f7a48');R(9,18+b,2,4,'#2f5f3a');R(14,14+b,1,8,'#3f7a48');R(6,17+b,12,1,shade(L.top,.6));if(f!==1){R(11,13+b,3,3,Sl);R(15,20+b,1,3,'#8fd0d8')}
 }else if(k==='maid'){
  if(f!==1){R(f?11:8,14+b,f?6:8,9,'#e8e6dc');R(f?11:8,14+b,f?6:8,1,'#ffffff');R(9,19+b,4,3,blood)}else{R(6,17+b,12,1,'#e8e6dc');R(10,17+b,4,3,'#ffffff')}R(7,12+b,10,1,'#e8e6dc');
 }else if(k==='chef'){
  if(f!==1){for(let i=0;i<3;i++){R(f?12:9,13+b+i*2,1,1,'#55585f');R(f?15:14,13+b+i*2,1,1,'#55585f')}R(8,12+b,8,1,'#b8352f');R(9,16+b,5,4,blood)}R(6,20+b,12,2,'#b9bab2');
 }else if(k==='punk'){
  R(6,12+b,3,8,'#1d1b22');R(15,12+b,3,8,'#1d1b22');for(let i=0;i<3;i++){R(7,13+b+i*2,1,1,'#c9cfd8');R(16,13+b+i*2,1,1,'#c9cfd8')}R(6,20+b,12,1,'#c9cfd8');
 }
 if(z&&f===0){R(12,17+b,4,4,deep);R(12,17+b,4,1,'#d6cfb4');R(12,19+b,4,1,'#d6cfb4')} // exposed ribs
 if(z&&f===2){R(11,17+b,3,3,deep);R(11,18+b,3,1,'#d6cfb4')}
 if(z&&f===1){R(9,15+b,3,4,blood);R(9,16+b,3,1,'#c9c2a6')}
 /* head */
 const x0=6+(f===2&&z?1:0)+(f<2&&z?[0,1,1,0][fr]:0),y0=1+b;
 if(her){R(x0+1,y0,10,10,S);R(x0,y0+1,12,8,S);R(x0,y0+1,1,7,Sl);R(x0+11,y0+2,1,7,Sd);R(x0+2,y0+10,8,1,Sd)}
 else{R(x0+1,y0,10,11,S);R(x0,y0+1,12,9,S);R(x0,y0+1,1,8,Sl);R(x0+11,y0+2,1,8,Sd);R(x0+1,y0+10,10,1,Sd)}
 if(f===0){
  if(z){
   R(x0+2,y0+4,3,3,'#1a1712');R(x0+7,y0+4,3,3,'#1a1712');R(x0+3,y0+5,2,1,'#ffd23d');R(x0+7,y0+5,2,1,'#ffd23d');R(x0+3,y0+4,1,1,'#fff3b0');R(x0+7,y0+4,1,1,'#fff3b0');
   R(x0+3,y0+8,6,2,'#2a0f10');R(x0+4,y0+8,1,1,'#ded8bd');R(x0+7,y0+8,1,1,'#ded8bd');R(x0+5,y0+9,1,1,'#ded8bd');R(x0+9,y0+7,2,3,blood);R(x0+5,y0+6,2,1,Sd);
  }else{
   R(x0+2,y0+5,3,2,'#f7f2e8');R(x0+7,y0+5,3,2,'#f7f2e8');R(x0+3,y0+5,1,2,'#2b1c14');R(x0+8,y0+5,1,2,'#2b1c14');R(x0+2,y0+4,3,1,shade(L.hair,.8));R(x0+7,y0+4,3,1,shade(L.hair,.8));R(x0+5,y0+7,2,1,Sd);R(x0+4,y0+9,4,1,shade(S,.6));
   if(her){R(x0+4,y0+9,4,1,S);R(x0+5,y0+9,2,1,'#b5484a');R(x0+1,y0+4,4,1,'#2b1c14');R(x0+7,y0+4,4,1,'#2b1c14');R(x0+1,y0+5,1,1,'#2b1c14');R(x0+10,y0+5,1,1,'#2b1c14')}
  }
 }
 if(f===2){
  if(z){R(x0+7,y0+4,3,3,'#1a1712');R(x0+8,y0+5,2,1,'#ffd23d');R(x0+8,y0+8,4,2,'#2a0f10');R(x0+9,y0+8,1,1,'#ded8bd');R(x0+11,y0+9,1,1,'#ded8bd');R(x0+4,y0+7,2,3,blood)}
  else{R(x0+8,y0+5,2,2,'#f7f2e8');R(x0+9,y0+5,1,2,'#2b1c14');R(x0+8,y0+4,3,1,shade(L.hair,.8));R(x0+12,y0+6,1,2,S);R(x0+9,y0+9,3,1,shade(S,.6));R(x0+4,y0+5,2,3,Sd);if(her){R(x0+9,y0+9,3,1,S);R(x0+10,y0+9,2,1,'#b5484a');R(x0+7,y0+4,4,1,'#2b1c14');R(x0+7,y0+5,1,1,'#2b1c14')}}
 }
 const H=L.hair;if(k==='player')drawBeard(R,x0,y0,f,L);
 if(k==='nurse'){R(x0,y0,12,3,H);R(x0,y0+2,2,8,H);if(f!==2)R(x0+10,y0+2,2,8,H);if(f===1)R(x0,y0,12,10,H);R(x0+2,y0-1,8,3,'#eef2ec');R(x0+5,y0-1,2,3,'#2f7f86');R(x0+4,y0,4,1,'#2f7f86')}
 else if(k==='mech'){R(x0,y0-1,12,4,'#c9823a');R(x0,y0-1,12,1,'#e6a45a');if(f===0)R(x0,y0+3,12,1,'#8d5722');if(f===2)R(x0+9,y0+2,5,1,'#8d5722');if(f===1)R(x0+1,y0+3,10,4,H)}
 else if(k==='soldier'){R(x0-1,y0-1,14,5,'#525c34');R(x0,y0-1,10,1,'#7b8650');R(x0+3,y0+1,3,2,'#414a29');R(x0+8,y0+2,3,1,'#6d7747');if(f===1)R(x0-1,y0+3,14,3,'#465029');if(f!==1)R(x0,y0+4,1,5,'#2b2616')}
 else if(k==='patient'){R(x0,y0+1,12,3,'#e8e6d8');R(x0,y0+3,12,1,'#b9b7a6');if(f===0)R(x0+8,y0+1,3,2,blood);R(x0+4,y0-1,3,2,H)}
 else if(k==='bell'){drawHair(R,x0,y0,f,H,'Short');R(x0+1,y0-3,10,4,L.top);R(x0+1,y0-3,10,1,shade(L.top,1.4));R(x0+1,y0,10,1,'#e0b84e')}
 else if(k==='maid'){drawHair(R,x0,y0,f,H,'Bun');R(x0+1,y0-1,10,2,'#f4f2ea');for(let i=0;i<4;i++)R(x0+1+i*3,y0-2,2,1,'#f4f2ea')}
 else if(k==='chef'){drawHair(R,x0,y0,f,H,'Short');R(x0+1,y0-2,10,3,'#e4e4dc');R(x0,y0-6,12,4,'#f4f4ec');R(x0+2,y0-7,8,1,'#f4f4ec');R(x0+3,y0-5,1,3,'#c9c9c0');R(x0+8,y0-5,1,3,'#c9c9c0')}
 else if(k==='punk')drawHair(R,x0,y0,f,H,'Mohawk');
 else if(z){drawHair(R,x0,y0,f,H,'Short');if(f<2)R(x0+8,y0,2,2,S)}
 else{const on=hat&&!OPENHAT.includes(hat);drawHair(on?(x,y,w,h,c)=>{if(y<y0){h-=y0-y;y=y0}if(h>0)R(x,y,w,h,c)}:R,x0,y0,f,H,L.style);if(k==='player')drawWorn(R,x0,y0,f,L.worn)}
 if(hat)drawHat(R,x0,y0,f,hat,L.hatc,H);
 /* near arms */
 const u=[0,1,0,-1][fr];
 if(bare)return;if(z){
  const slv=k==='mech'?'#c9823a':k==='punk'?S:L.top;
  if(f===0){T(slv,3,12+b,4,4);T(slv,17,12+b,4,4);T(S,3,15+b,3,6+u);T(S,18,15+b,3,6-u);R(3,20+b+u,4,2,Sl);R(17,20+b-u,4,2,Sl);R(3,18+b,2,1,blood)}
  if(f===1){T(slv,3,11+b,4,5);T(slv,17,11+b,4,5);T(Sd,2,7+b+u,3,5);T(Sd,19,7+b-u,3,5)}
  if(f===2){T(slv,9,13+b,5,4);T(S,13,13+b+u,7,3);R(19,12+b+u,3,2,Sl);R(20,15+b+u,2,1,Sl);R(15,14+b+u,2,1,blood)}
 }else{
  if(f===0&&her){T(arm,4,13+b,3,5);T(arm,17,13+b,3,5);R(5,17+b,3,3,S);R(16,17+b,3,3,S)}
  else if(f===0){T(arm,3,13+b,4,5);T(arm,17,13+b,4,5);R(5,17+b,3,3,S);R(16,17+b,3,3,S)}
  if(f===2){T(arm,her?10:9,13+b,her?3:4,5);R(12,16+b,4,3,S)}
 }
}
/* Frames are 30x40, drawn the first time they are needed. v is the look variant, plus 3 with a Santa hat. The player's variant 1 is the one that carries a gun on the menus. */
let CH={};
/* people who are still people: one spare, then the pairs in DUOS. 'lost' is what the labs make of them */
const FRIENDS=[['#d8a078','#3a2418','Long','#d8b04a','#4a5a78'],['#c88a5c','#2a1a14','Long','#e8e2cf','#3f4a5c'],['#e6c4a0','#8a5a30','Short','#4f7a58','#4a4038'],['#8a5a3c','#17110e','Long','#a8485a','#38405a'],['#6b4530','#1a1412','Short','#5a86a8','#5a4a3a'],['#e2b48c','#6a3018','Long','#5f7f4a','#3d3a34'],['#b07a50','#201814','Short','#b06a3a','#3f4652'],['#ecc8a4','#b8b0a4','Long','#6a5a8a','#4a4650'],['#7a4c34','#141010','Short','#8a8f5a','#3a4250'],['#c49070','#8a3a1c','Long','#3f7f86','#50443a'],['#dcb088','#c8a050','Short','#7a3f4a','#444c44']];
/* bare: a zombie without its arms, for when 174 draws them */
function chr(k,v,f,fr,bare){
 const i=v*12+f*4+fr+(bare?500:0),A=CH[k]||(CH[k]=[]);if(A[i])return A[i];
 let L,hat;if(k==='friend'||k==='lost'){const[skin,hair,style,top,pants]=FRIENDS[v];L={skin:k==='lost'?'#8fa886':skin,hair,style,top,pants,pack:'',boot:'#3a2a20'};hat='None'}else if(k==='player'){L=lookOf(CFG.look);hat=L.hat}
 else{const B=LOOKS[k];L={...B,skin:shade(B.skin,ZSKIN[v%3]),top:B.alt[v%3]};hat=v>2?'Santa':''}
 const c=sprite(30,40,R=>drawChar((x,y,w,h,q)=>R(x+3,y+9,w,h,q),k,f,fr,L,hat,k==='player'&&v,bare));return A[i]={c:form(c),w:whiten(c)};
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
