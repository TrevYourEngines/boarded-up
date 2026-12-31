/* ===== 2c. People =====
   Everybody who walks is drawn here: the player, the survivors and every zombie. A body is built from round, tapering limbs with knees and elbows,
   lit from the upper left. Clothes are painted onto the body afterwards, in the coordinates of a 24x29 figure, so they take its light and follow
   its shape. Hair, hats, beards and glasses come from 040 and 041.
   A picture is PW by PH. Its middle is PX, and PY rows down from its top is the y of whoever it shows, so draw it at x-PX, y-PY. */
const PW=48,PH=52,PX=24,PY=47,LEG=3,LIT=[.4,.6,.8,1,1.2];
/* three ways to walk: drag one leg, stiff with both arms out, or hunched with one arm hanging. reach: how far each arm is held out */
const GAIT=[{lean:2,drag:1,hunch:1,reach:[1,.55]},{lean:0,drag:0,hunch:0,reach:[.9,1]},{lean:4,drag:.4,hunch:3,reach:[.35,1]}],SPRINTS={lean:6,drag:0,hunch:2,reach:[.5,.5]},ALIVE={lean:1,drag:0,hunch:0,reach:[0,0]};
/* five builds: height and width in dots. Looks only: every zombie is as easy to hit. A zombie's number, from z.hat, fixes its build, walk and hair */
const BUILDS=[[-3,-.6],[-2,.5],[0,0],[1,.9],[2,-.5]],numOf=z=>z.hat===undefined?2:(z.hat*997|0)%30,buildOf=z=>numOf(z)%5;
const rgbOf=(m=>q=>m[q]??(m[q]=parseInt(q.slice(1),16)))({}),dim=(n,f)=>{const v=c=>c*f>255?255:Math.round(c*f);return v(n>>16)<<16|v(n>>8&255)<<8|v(n&255)};
const PC=new Int32Array(PW*PH),PT=new Float32Array(PW*PH),PI_=new Uint8Array(PW*PH);
/* o: still, breath, blink, gun (hands are drawn on the gun later), bare (no arms, 174 draws them), plate (armor, 044), run (1 sprints, 2 with red eyes), n (which zombie), pose: 'hit', 'buckle' or 'lie'.
   Returns the picture, and where the eyes are, for the glow in the dark */
function people(k,f,fr,L,hat,o){
 const W=PW,H=PH,C=PC.fill(-1),T=PT,P=PI_.fill(0),z=k!=='player'&&k!=='friend',D=z&&DRESS[k]||{},her=L.body==='Female',S=L.skin,Sd=shade(S,.74),Sl=shade(S,1.18),blood=CFG.blood?'#7a1f1c':'#4a4c3c',deep=CFG.blood?'#3a1414':'#33352a';
 const n=o.n||0,[dh,dw]=z?BUILDS[n%5]:[0,0],sprint=z&&o.run&&!o.pose,G=sprint?SPRINTS:z?GAIT[n%3]:ALIVE,eye=o.run>1?'#ff4a34':'#ffd23d',ox=12,oy=PY-28,w=fr/8*TAU,co=Math.cos(w),si=Math.sin(w),still=o.still,pose=o.pose,fixed=still||pose==='buckle'||pose==='lie';
 const put=(m,q,id,sep=1)=>{q=rgbOf(q);if(sep){for(let i=0;i<m.length;i+=2)PI_[m[i]]=250;for(let i=0;i<m.length;i+=2)for(const j of[m[i]-1,m[i]+1,m[i]-W,m[i]+W])if(j>=0&&P[j]!==250&&P[j]!==id&&C[j]>=0&&T[j]!==9){C[j]=dim(C[j],.45);T[j]=9}}
  for(let i=0;i<m.length;i+=2){C[m[i]]=q;T[m[i]]=m[i+1];P[m[i]]=id}};
 const limb=(p,q,id,sep)=>{const m=[];let a=99,b=99,c=0,d=0;for(const[x,y,r]of p){a=Math.min(a,x-r);b=Math.min(b,y-r);c=Math.max(c,x+r);d=Math.max(d,y+r)}
  for(let y=Math.max(0,Math.ceil(b));y<=Math.min(H-1,d);y++)for(let x=Math.max(0,Math.ceil(a));x<=Math.min(W-1,c);x++){let B=-1,l=0;
   for(let i=0;i<p.length-1;i++){const s=p[i],e=p[i+1],u=e[0]-s[0],v=e[1]-s[1],t=clamp(((x-s[0])*u+(y-s[1])*v)/(u*u+v*v||1),0,1),X=x-s[0]-u*t,Y=y-s[1]-v*t,r=s[2]+(e[2]-s[2])*t,g=r-Math.sqrt(X*X+Y*Y);if(g>B){B=g;l=-(X*.75+Y*.55)/r}}
   if(B>=0)m.push(y*W+x,l*.55)}put(m,q,id,sep)};
 /* the elbow or knee between two points. bend 1: an elbow of somebody who faces right goes back when the arm hangs and down when it reaches out, never the other way */
 const joint=(a,b,len,bend)=>{const x=b[0]-a[0],y=b[1]-a[1],d=hyp(x,y)||1,h=Math.sqrt(Math.max(0,len*len/4-d*d/4))*bend;return[(a[0]+b[0])/2-y/d*h,(a[1]+b[1])/2+x/d*h]};
 /* a runner's hands: up in front of the chest, then back beside the hip */
 const swing=(x,y,q)=>q>0?[x+q*7,y+4-q*3]:[x+q*4,y+6];
 const glove=D.glove||L.glove||S,arm=(s,h,bend,q,id,len=11)=>{const e=joint(s,h,len,bend),r=her?-.2:0;limb([[...s,2+r],[...e,1.7+r]],q,id);limb([[...e,1.5+r],[...h,1.2]],D.long?q:S,id+1,0);limb([[...h,1.6],[h[0],h[1]+.01,1.6]],glove,id+1,0)};
 const dot=(x,y,q,id=21)=>{const i=Math.round(y)*W+Math.round(x);C[i]=rgbOf(q);T[i]=0;P[i]=id};
 /* how the weight moves */
 const bob=fixed?0:Math.round((sprint?2:z?1.1:.9)*Math.abs(co)+(G.drag&&si<0?.8:0)),b=-LEG-dh+bob+(pose==='buckle'?4:0)+(o.breath||0),sway=fixed?0:f<2?si*(z?1.4:.6):0,lean=f===2?z?G.lean:still?0:1:0,mid=ox+12+sway;
 /* legs */
 const hipY=oy+19.5+b,wide=1+dw*.12,torn=[];
 for(const i of[0,1]){const s=i?1:-1,a=w+i*PI,c=Math.cos(a),q=Math.sin(a),bad=i&&G.drag,lift=fixed?0:Math.max(0,q)*(sprint?4.5:z?bad?.3:2:3),pants=D.legs?L.top:L.pants;
  if(f<2){const hx=ox+12+sway*.6+s*2.6,fx=ox+12+s*(pose==='lie'?5.5:3.1)+(bad?.8:0),fy=oy+27.4-lift+(still?0:(f?-1:1)*c*.9),kn=[(hx+fx)/2+s*(pose==='buckle'?2:.4),(hipY+fy)/2-(lift?.8:0)];
   limb([[hx,hipY,2.3*wide],[...kn,2.1],[fx,fy-1.6,1.7]],pants,10+i);limb([[fx-.6,fy+(f?0:.5),1.6],[fx+.6+(bad?.6:0),fy+(f?0:.5),1.6]],L.boot,12+i,0);if(z&&!i&&!D.whole)torn.push([Math.round(kn[0])-1,Math.round(kn[1]),10])}
  else{const hx=ox+12+(i?-.6:.6)-(z?.5:0),fx=ox+12+(still?i?-1.6:1.6:c*(sprint?6:z?bad?2.6:3.4:4.6)-(bad?1.4:0)),fy=oy+27.4-lift-(!still&&!z&&c<-.6?.8:0),K=joint([hx,hipY],[fx,fy-1.6],8.2+LEG+dh,-1);
   limb([[hx,hipY,2.5*wide],[...K,2.1],[fx,fy-1.6,1.7]],i?shade(pants,.72):pants,10+i);limb([[fx-.4,fy,1.6],[fx+2.1,fy+.1,1.4]],i?shade(L.boot,.75):L.boot,12+i,0)}}
 for(const[x,y,id]of torn)for(const j of[0,1,W,W+1]){const i=y*W+x+j;if(P[i]===id)C[i]=rgbOf(S)}
 /* arms that pass behind the body */
 const slv=sleeveOf(k,L),sh=oy+14+b+G.hunch*.4,u=still?0:si;
 if(!o.bare){
  if(f===2){const sx=mid+lean*.7+.5;if(sprint)arm([sx,sh],swing(sx,sh,-co),1,shade(slv,.7),30);else if(z)arm([sx+1,sh],pose==='hit'?[sx-3,sh-5]:[sx+4+6*G.reach[1],sh+(1-G.reach[1])*8-u],1,shade(slv,.7),30);else if(!pose&&!o.gun)arm([sx,sh],[sx+1-(still?0:co*3.5),sh+7.5-(still?0:Math.abs(co))],1,shade(slv,.7),30,9.2)}
  if(f===1&&!o.gun)for(const s of[-1,1]){if(o.point&&s>0)continue;const r=G.reach[s<0?0:1];if(z)arm([mid+s*5,sh],[mid+s*(6.5+(1-r)*1.4),sh+(r>.7?-3:7)+s*u],r>.7?s:-s,slv,30+(s+1)*2,r>.7?10:8);else arm([mid+s*5,sh],[mid+s*6.6,sh+7+s*u*1.4],-s,slv,30+(s+1)*2,7.9)}}
 /* the body: shoulders, ribs, waist, hips. It turns a little with each step */
 const long=D.hem||(L.cut==='Raincoat'?12.6:9.6),m=[],cx=y=>mid+(f===2?lean*(1-y/9)*.9:0),tw=still||f===2?0:u*.5;
 for(let y=0;y<long;y++){const i=Math.min(9,y),hw=(f===2?[3,4.2,4.7,4.8,4.7,4.5,4.3,4.2,4.4,4.6]:[4.2,5.6,6,5.9,5.7,5.4,5.1,4.9,5,5.2])[i]*(her?y>3&&y<8?.84:.92:1)+dw*.6+(y>9?(y-9)*(D.flare||.35):0),c=cx(y)+(y<4?tw:0);
  for(let x=Math.max(0,c-hw-1|0);x<W&&x<c+hw+1;x++){const d=(x+.5-c)/hw;if(d>=-1&&d<=1)m.push(Math.round(oy+12+b+y)*W+x,-d*.42-(y/9-.45)*.2+(y?0:.2))}}
 const block=(x,y,a,c,q,id)=>{const m=[];for(let j=0;j<c;j++)for(let i=0;i<a;i++){if(a>3&&c>3&&(i===0||i===a-1)&&(j===0||j===c-1))continue;m.push((Math.round(y+oy)+j)*W+Math.round(x+ox)+i,-(i/a-.5)*.5-(j/c-.5)*.4)}put(m,q,id,0)},BLK=(x,y,a,c,q)=>block(x,y,a,c,q,40);
 if(k==='player')drawBehind(BLK,(h,x,y,a,c)=>BLK(x,y,a,c,h),f,b,L);
 put(m,L.top,1);
 const turn=Math.round(sway),R=(x,y,a,c,q)=>{q=rgbOf(q);for(let j=0;j<c;j++){const Y=Math.round(y+j+oy),X=Math.round(x+ox)+turn+(f===2?Math.round(cx(Y-oy-12-b)-mid):0);for(let i=0;i<a;i++){const n=Y*W+X+i;if(P[n]===1&&T[n]!==9)C[n]=q}}},
  B=(h,x,y,a,c)=>{if(k==='player'&&f===1&&h===L.pack)block(x,y,a,c,h,1);else R(x,y,a,c,h)};
 if(k==='player')drawCloth(R,B,BLK,f,b,L);else{(D.top||(()=>{}))(R,f,b,L,{n,blood,BLK,Sl,Sd});
  if(o.plate)drawPlate(R,f,b);else if(z&&!D.whole){if(f===0){R(12,16+b,4,5,deep);R(12,17+b,4,1,'#d6cfb4');R(13,19+b,3,1,'#c9c2a6')}if(f===2){R(11,16+b,4,4,deep);R(11,17+b,3,1,'#d6cfb4');R(12,19+b,2,1,'#c9c2a6')}if(f===1){R(9,15+b,3,4,blood);R(9,16+b,3,1,'#c9c2a6')}}}
 /* head: a skull with a jaw. x0,y0 is the top left corner of the 12x11 space that hair and hats are drawn in */
 const loll=z&&!fixed?Math.round(Math.sin(w-1)*1.1):0,x0=Math.round(6+sway+(f===2?lean*1.15+(z?1:0):loll)+(pose==='hit'?f===2?-3:-1:0)),y0=1+b+Math.round(G.hunch*(f===2?.7:.5))-(pose==='hit'?1:0),hd=[],hl=(x,y)=>.03-(x-5.5)*.07-(y-5)*.057;
 for(let y=0;y<12;y++){let l=0,r=11;if(y===0){l=2;r=9}else if(y===1||y===9){l=1;r=10}else if(y===8){l=1;r=10}else if(y===10){l=2;r=9}else if(y===11){l=z?3:4;r=z?8:7}
  if(her&&y>7){l++;r--}if(f===2){if(y>7)l+=2;if(y===6||y===7)r=12;if(y===4)r=10;if(z&&y>9)r++}if(f===1&&y===11){l=4;r=7}for(let x=l;x<=r;x++)hd.push((y0+y+oy)*W+x0+x+ox,hl(x,y))}
 put(hd,S,2);
 const HR=(x,y,a,c,q)=>{if(q.length>7)return;q=rgbOf(q);for(let j=0;j<c;j++)for(let i=0;i<a;i++){const X=Math.round(x+i+ox),Y=Math.round(y+j+oy),n=Y*W+X;if(X<0||X>=W||Y<0||Y>=H)continue;C[n]=q;T[n]=hl(x+i-x0,y+j-y0);P[n]=3}},F=(x,y,a,c,q)=>{q=rgbOf(q);for(let j=0;j<c;j++)for(let i=0;i<a;i++){const n=(y0+y+j+oy)*W+x0+x+i+ox;C[n]=q;T[n]=0;P[n]=3}},hood=D.hood;
 if(f===0&&!hood){if(z){
   F(2,4,3,3,'#1a1712');F(7,4,3,3,'#1a1712');F(3,5,2,1,eye);F(7,5,2,1,eye);F(1,7,1,2,Sd);F(10,7,1,2,Sd);F(5,6,2,1,Sd);F(5,7,1,1,'#2a1a16');F(3,8,6,n&1?2:3,'#2a0f10');for(const x of[4,6,8])F(x,8,1,1,'#ded8bd');if(!(n&1))for(const x of[5,7])F(x,10,1,1,'#ded8bd');if(n%4<3)F(n%4===1?2:9,8,1,3,blood);if(n%4===2)F(4,11,2,1,blood)}
  else{for(const x of[2,7]){F(x,5,3,2,'#f4eee2');F(x+1,5,1,2,'#2b1c14');if(o.blink){F(x,5,3,1,Sd);F(x,6,3,1,shade(S,.55))}F(x,4,3,1,shade(L.hair,.8))}F(5,7,2,1,Sd);F(4,9,4,1,her?'#b5484a':shade(S,.6));if(her){F(1,5,1,1,'#2b1c14');F(10,5,1,1,'#2b1c14')}}}
 if(f===2&&!hood){if(z){F(7,4,3,3,'#1a1712');F(8,5,2,1,eye);F(8,8,4,n&1?2:3,'#2a0f10');F(9,8,1,1,'#ded8bd');F(11,8,1,1,'#ded8bd');if(!(n&1))F(10,10,1,1,'#ded8bd');if(n%4<3)F(4,7,2,3,blood);F(6,8,1,2,Sd)}
  else{F(8,5,2,2,'#f4eee2');F(9,5,1,2,'#2b1c14');if(o.blink){F(8,5,2,1,Sd);F(8,6,2,1,shade(S,.55))}F(8,4,3,1,shade(L.hair,.8));F(9,9,2,1,her?'#b5484a':shade(S,.6));F(4,5,2,3,Sd);F(4,5,1,1,Sl)}}
 if(z)(o.plate?plateHelm:D.head||bareHead)(HR,f,x0,y0,L,{n,her,blood,S,F,eye});
 else{const on=hat&&!OPENHAT.includes(hat);if(k==='player')drawBeard(HR,x0,y0,f,L);drawHair(on?(x,y,w,h,c)=>{if(y<y0){h-=y0-y;y=y0}if(h>0)HR(x,y,w,h,c)}:HR,x0,y0,f,L.hair,L.style);if(k==='player')drawWorn(HR,x0,y0,f,L.worn)}
 if(hat)drawHat(HR,x0,y0,f,hat,L.hatc,L.hair);
 /* arms in front of it */
 if(!o.bare){
  if(f===0&&!o.gun)for(const s of[-1,1]){const r=G.reach[s<0?0:1],X=mid+s*(5.2+dw*.4),id=20+(s+1)*2;
   if(pose==='lie')arm([X,sh],[X+s*6,sh+(s<0?-4:4)],s,slv,id,9);else if(pose==='hit')arm([X,sh],[X+s*4.5,sh-(s<0?4:-2)],s,slv,id,10);
   else if(z){const h=[mid+s*(r>.7?7.6:7.2),sh+(r>.7?6:sprint?5:9)+s*u*(sprint?4:1)];arm([X+s*.4,sh],h,-s,slv,id,r>.7?7:9);if(r>.7){/* a hand held out toward you */limb([[h[0],h[1],2.3],[h[0]+.1,h[1]+1,2.1]],D.glove||Sl,id+1);for(let i=-1;i<2;i++)dot(h[0]+i*2-.5,h[1]+3,D.glove||S)}}
   else arm([X,sh],[mid+s*6.6,sh+7.5+s*u*1.3],-s,slv,id,8)}
  if(f===2){const sx=mid+lean*.7-1;if(pose==='hit')arm([sx,sh],[sx+3,sh-7],1,slv,20);else if(sprint)arm([sx,sh],swing(sx,sh,co),1,slv,20);else if(z){const r=G.reach[0],h=[sx+4+7*r,sh+(1-r)*8+u];arm([sx,sh],h,1,slv,20,12);if(r>.6)for(let i=0;i<3;i++)dot(h[0]+2,h[1]-1.5+i*1.5,D.glove||Sl);if(!D.long)dot(h[0]-3,h[1],blood)}
   else if(!o.gun&&!o.point)arm([sx,sh],[sx+(still?0:co*3.5)+1,sh+7.5-(still?0:Math.abs(co))],1,slv,20,9.2)}}
 /* to a picture: five tones, a dark outline, light from above and shade toward the feet */
 const c=mkc(W,H),q=c.getContext('2d'),I=q.createImageData(W,H),d=I.data;
 for(let y=0,i=0;y<H;y++){const t=y/H,up=t<.1?.2:t<.42?.2*(.42-t)/.32:0,dn=t>.55?.44*(t-.55)/.45:0;for(let x=0;x<W;x++,i++){let v=C[i];
  if(v<0){if((x&&C[i-1]>=0)||(x<W-1&&C[i+1]>=0)||(y&&C[i-W]>=0)||(y<H-1&&C[i+W]>=0))v=0x0d0b10;else continue}else if(T[i]!==9)v=dim(v,LIT[clamp(Math.floor(3.5+T[i]*2.9+((x+y)&1?.08:-.08)),0,4)]);
  const j=i*4;d[j]=(v>>16)*(1-up-dn)+255*up+10*dn;d[j+1]=(v>>8&255)*(1-up-dn)+240*up+8*dn;d[j+2]=(v&255)*(1-up-dn)+214*up+34*dn;d[j+3]=255}}
 q.putImageData(I,0,0);
 return{c,get w(){const q=whiten(c);Object.defineProperty(this,'w',{value:q});return q},eyes:!z||hood||f===1?0:f===2?[x0+ox+8-PX,y0+oy+5-PY]:[x0+ox+3-PX,y0+oy+5-PY,x0+ox+7-PX]};
}
/* the player's own clothes: the plain jacket here, every other top in 041 */
function drawCloth(R,T,BLK,f,b,L){
 const P=L.pack,c=L.top;R(7,12+b,10,1,shade(c,1.25));if(L.cut!=='Jacket')return drawTop(R,T,f,b,L);
 if(f===0){R(10,12+b,4,9,WHITE);R(11,14+b,2,1,'#c9c3b4');R(9,12+b,1,9,shade(c,.6));R(14,12+b,1,9,shade(c,.6));R(6,20+b,12,1,BELT);R(11,20+b,2,1,'#c7a24a');if(P){R(8,13+b,1,6,shade(P,.8));R(15,13+b,1,6,shade(P,.8))}}
 if(f===1){if(P){T(P,7,12+b,10,9);R(8,16+b,8,4,shade(P,.78));R(11,16+b,2,2,'#c7a24a');R(8,13+b,8,1,shade(P,1.3))}else{R(11,13+b,1,8,shade(c,.7));R(6,20+b,12,1,BELT)}}
 if(f===2){R(14,12+b,3,9,WHITE);R(9,20+b,9,1,BELT);if(P){BLK(4,12+b,5,9,P);BLK(4,16+b,4,3,shade(P,.78))}}
}
/* the pictures, drawn the first time they are needed. A phone never needs more than a few hundred at once, so past 2,500 all are dropped and drawn again.
   v is the look variant, plus 3 with a Santa hat */
let CH={},CHN=0;
/* people who are still people: one spare, then the pairs in DUOS. 'lost' is what the labs make of them */
const FRIENDS=[['#d8a078','#3a2418','Long','#d8b04a','#4a5a78'],['#c88a5c','#2a1a14','Long','#e8e2cf','#3f4a5c'],['#e6c4a0','#8a5a30','Short','#4f7a58','#4a4038'],['#8a5a3c','#17110e','Long','#a8485a','#38405a'],['#6b4530','#1a1412','Short','#5a86a8','#5a4a3a'],['#e2b48c','#6a3018','Long','#5f7f4a','#3d3a34'],['#b07a50','#201814','Short','#b06a3a','#3f4652'],['#ecc8a4','#b8b0a4','Long','#6a5a8a','#4a4650'],['#7a4c34','#141010','Short','#8a8f5a','#3a4250'],['#c49070','#8a3a1c','Long','#3f7f86','#50443a'],['#dcb088','#c8a050','Short','#7a3f4a','#444c44']];
/* the colors somebody wears */
function wears(k,v,n=0){
 if(k==='player')return lookOf(CFG.look);if(k==='friend'||k==='lost'){const[skin,hair,style,top,pants]=FRIENDS[v];return{skin:k==='lost'?'#8fa886':skin,hair,style,top,pants,pack:'',boot:'#3a2a20',body:style==='Long'?'Female':'Male'}}
 const B=LOOKS[k]||LOOKS.cop,D=DRESS[k]||{},s=D.sex===undefined?n%2:D.sex;return{...B,skin:shade(B.skin,ZSKIN[v%3]),top:B.alt[v%3],hair:D.own?B.hair:n%5===4?'#8a8478':[B.hair,B.hair,'#2a2420','#6a4a2a','#7a3a22'][(n>>1)%5],style:s?['Long','Bun','Ponytail'][n%3]:['Short','Buzz','Short'][n%3],body:s?'Female':'Male'};
}
const NOPOSE={};
function chr(k,v,f,fr,o=NOPOSE){
 const n=k==='player'||k==='friend'?0:o.n||0,i=(((v*30+n)*3+f)*8+(o.still?0:fr))*4096+(o.run||0)*1024+(o.plate?512:0)+(o.still?1:0)+(o.breath?2:0)+(o.blink?4:0)+(o.gun?8:0)+(o.bare?16:0)+(o.point?32:0)+(o.pose==='hit'?64:o.pose==='buckle'?128:o.pose==='lie'?256:0);
 let A=CH[k]||(CH[k]=new Map()),r=A.get(i);if(r)return r;if(++CHN>2500){CH={};CHN=0;A=CH[k]=new Map()}
 const L=wears(k,v,n);r=people(k,f,fr,L,k==='player'?L.hat:k==='friend'||k==='lost'?'None':v>2?'Santa':'',o);A.set(i,r);return r;
}
/* one still picture of a look, for the character screen */
const lookPic=(o,f=0)=>{const L=lookOf(o);return people('player',f,2,L,L.hat,{still:1}).c};
const flipped=(g,c,x,y,on)=>{if(on){g.save();g.translate(x,0);g.scale(-1,1);g.drawImage(c,-PX,y);g.restore()}else g.drawImage(c,x-PX,y)};
/* both hands on the gun, whichever of the 16 ways it points. x,y is where the holder stands, by: how far the hands have moved with the body. The gun's grip is 12 above the ground.
   far is how much further the other hand reaches: along a long gun, or around the grip of a small one */
function holdGun(g,x,y,a,f,flip,L,id,mods,by=0,kick=0){
 const A=a*TAU/16,C=Math.cos(A),D=Math.sin(A),k=kick?-2:0,X=x+(f===2?flip?-2:2:0)+Math.round(C*k),Y=y-12+by+Math.round(D*k)-(kick?1:0),t=c=>[shade(c,.62),c,shade(c,1.25)],s=sleeve(L),top=t(s),skin=t(L.skin),far=['pistol','magnum','nail'].includes(id)?2:9,
  sy=y-17+by,sh=f===2?[[x+(flip?1:-1),sy],[x+(flip?-2:2),sy]]:[[x-5,sy],[x+5,sy]],own=f===2?0:C>=0?0:1;
 const one=(s0,h)=>{const u=h[0]-s0[0],v=h[1]-s0[1],d=hyp(u,v)||1,q=Math.sqrt(Math.max(0,30-d*d/4))*(f<2?(s0[0]<=x?1:-1)*(v<-Math.abs(u)?-1:1):flip?-1:1),e=[s0[0]+u*.5-v/d*q,s0[1]+v*.5+u/d*q],p=[[s0[0],s0[1],4],[e[0],e[1],3,top],[h[0],h[1],3,L.cut==='Tank top'?skin:top]];
  armBits(g,p,true);armBits(g,p,false);const i=Math.round(h[0]),j=Math.round(h[1]);g.fillStyle=CLAWINK;g.fillRect(i-2,j-2,5,5);g.fillStyle=skin[1];g.fillRect(i-1,j-1,3,3);g.fillStyle=skin[2];g.fillRect(i-1,j-1,2,1)};
 one(sh[1-own],[X+C*far,Y+D*far+1]);g.drawImage(gunAt(id,a,mods),X-28,Y-28);one(sh[own],[X+C*1.5,Y+D*1.5+1]);
}
