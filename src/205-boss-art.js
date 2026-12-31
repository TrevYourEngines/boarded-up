/* ===== 5c2. How the bosses look =====
   Bosses aren't built from boxes like everyone else. brush() paints round, tapering shapes on the same pixel grid, lit from the top left,
   and puts a dark line where one part passes in front of another. Each boss has four walking frames and one for its attack (f 4).
   The feet stand at BOSSX, BOSSY of the picture. */
const BOSSW=80,BOSSH=80,BOSSX=40,BOSSY=74;
function brush(w,h){
 const B=new Int32Array(w*h).fill(-1),INK=0x120e14,hex=q=>parseInt(q.slice(1),16),memo={},
 tones=q=>memo[q]||(memo[q]=[.34,.55,.78,1,1.27].map((k,i)=>{const n=hex(q),v=(c,m)=>Math.min(255,c*k*m|0);return v(n>>16,i<2?.94:1)<<16|v(n>>8&255,1)<<8|v(n&255,i<2?1.14:1)})),
 noise=(x,y)=>((x*73+y*151+(x*y)%7*31)%17)/17-.5,
 shape=(x0,y0,x1,y1,at,q,o={})=>{const T=tones(q),m=[];
  for(let y=Math.max(0,y0|0);y<=Math.min(h-1,Math.ceil(y1));y++)for(let x=Math.max(0,x0|0);x<=Math.min(w-1,Math.ceil(x1));x++){const l=at(x,y);if(l!==undefined)m.push([y*w+x,x,y,l])}
  if(o.ink!==0){const s=new Set(m.map(p=>p[0]));for(const[i,x,y]of m)for(const[j,ok]of[[i-1,x],[i+1,x<w-1],[i-w,y],[i+w,y<h-1]])if(ok&&!s.has(j)&&B[j]>=0)B[j]=INK}
  for(const[i,x,y,l]of m)B[i]=o.flat?hex(q):T[Math.max(0,Math.min(4,Math.floor(2.75+l*2.5+((x+y)&1?.16:-.16)+noise(x,y)*(o.n||.25))))]},
 /* a chain of circles [x,y,radius] with the gaps filled: arms, necks, bodies */
 limb=(p,q,o)=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const[x,y,r]of p){a=Math.min(a,x-r);b=Math.min(b,y-r);c=Math.max(c,x+r);d=Math.max(d,y+r)}
  shape(a,b,c,d,(x,y)=>{let best=-1e9,L;for(let i=0;i<p.length;i++){const s=p[i],e=p[i+1]||s,u=e[0]-s[0],v=e[1]-s[1],t=Math.max(0,Math.min(1,((x-s[0])*u+(y-s[1])*v)/(u*u+v*v||1))),X=x-s[0]-u*t,Y=y-s[1]-v*t,r=s[2]+(e[2]-s[2])*t,k=r-Math.hypot(X,Y);if(k>best){best=k;L=-(X*.55+Y*.8)/Math.max(r,1)}}return best>=0?L:undefined},q,o)},
 ball=(cx,cy,rx,ry,q,o)=>shape(cx-rx,cy-ry,cx+rx,cy+ry,(x,y)=>{const u=(x-cx)/rx,v=(y-cy)/ry;return u*u+v*v<=1?-(u*.55+v*.8):undefined},q,o),
 /* cloth and plates: any outline. fold ripples it, and a ragged hem comes from the outline itself */
 poly=(p,q,o={})=>{const X=p.map(a=>a[0]),Y=p.map(a=>a[1]),a=Math.min(...X),c=Math.max(...X),b=Math.min(...Y),d=Math.max(...Y);
  shape(a,b,c,d,(x,y)=>{let odd=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if(p[i][1]>y!==p[j][1]>y&&x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0])odd=!odd;return odd?.55-(x-a)/(c-a||1)*.9-(y-b)/(d-b||1)*.35+(o.fold?Math.sin(x*o.fold+y*.12)*.4:0):undefined},q,o)},
 dot=(x,y,a,b,q)=>{const c=hex(q);for(let j=y|0;j<(y|0)+b;j++)for(let i=x|0;i<(x|0)+a;i++)if(i>=0&&j>=0&&i<w&&j<h)B[j*w+i]=c},
 line=(x0,y0,x1,y1,q,t=1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=n;i++)dot(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),t,t,q)},
 arc=(cx,cy,rx,ry,a,b,q)=>{for(let u=a;u<=b;u+=.6/Math.max(rx,ry))dot(Math.round(cx+Math.cos(u)*rx),Math.round(cy+Math.sin(u)*ry),1,1,q)},
 done=()=>{const c=mkc(w,h),g=c.getContext('2d'),I=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;let v=B[i];if(v<0&&((x&&B[i-1]>=0)||(x<w-1&&B[i+1]>=0)||(y&&B[i-w]>=0)||(y<h-1&&B[i+w]>=0)))v=0x0d0b10;if(v<0)continue;I.data[i*4]=v>>16;I.data[i*4+1]=v>>8&255;I.data[i*4+2]=v&255;I.data[i*4+3]=255}g.putImageData(I,0,0);return c};
 return{limb,ball,poly,dot,line,arc,done};
}
/* s: which leg is forward, -1 to 1. b: how far the body has sunk on this step. a: true while attacking */
const BOSSART=[
 ({limb,ball,poly,dot,line,arc},s,b,a)=>{/* the night manager: a bull in a burst dinner jacket. It walks on its knuckles and carries every room key it ever took back */
  const y=b+(a?3:0),k='#8a9a62',J='#6d2030',D='#1c1720';
  limb([[33,56,6],[31+s*2,66,5],[30+s*3,71,4]],D);limb([[47,56,6],[50-s*2,66,5],[51-s*3,71,4]],D);dot(26+s*3,72,9,3,'#0f0c0f');dot(47-s*3,72,9,3,'#0f0c0f');
  poly([[27,46],[53,46],[59,64],[55,61],[53,67],[49,61],[45,65],[41,60],[36,66],[32,61],[27,67],[25,61],[20,63]],'#4c1522',{fold:.8});
  limb([[40,52+y,12],[41,38+y,17],[45,28+y,13]],J);limb([[24,34+y,9],[34,25+y,11],[46,21+y,10]],J);
  /* the seam along the back has given way */
  line(37,14+y,46,13+y,'#2a0c14');line(46,13+y,56,20+y,'#2a0c14');for(let i=0;i<4;i++)dot(40+i*4,11+y+(i>2?3:0),2,3,'#cfc6a4');
  poly([[33,38+y],[47,37+y],[45,60+y],[40,63+y],[35,59+y]],'#ddd6c4',{fold:1.1});for(const[p,q]of[[39,45],[39,50],[38,55]])dot(p,q+y,2,2,'#1a1418');dot(42,47+y,3,8,'#8a2a24');dot(43,55+y,2,5,'#6a1a18');
  poly([[29,36+y],[36,37+y],[37,57+y],[31,50+y]],'#8c3040');poly([[52,35+y],[46,37+y],[44,58+y],[51,50+y]],'#54172a');for(const[p,q]of[[32,54],[48,54]])dot(p,q+y,2,2,'#ffd257');dot(28,40+y,6,2,'#ffd257');
  /* arms: the left one has outgrown its sleeve */
  limb([[58,31+y,8],[64,43+y,6],[63,52,5]],J);limb([[63,52,5],[62,63-(s<0),5]],k);ball(62,67-(s<0)*2,6,5,k);for(let i=0;i<3;i++)dot(59+i*3,69-(s<0)*2,1,3,'#4a5a34');dot(58,52,10,2,'#e0d8c4');
  limb([[21,33+y,10],[12,45+y,8]],J);limb([[13,46+y,8],[11,58,7],[13,64-(s>0)*2,7]],k,{n:.6});poly([[4,45+y],[21,43+y],[20,53+y],[17,49+y],[14,55+y],[11,50+y],[8,54+y],[5,50+y]],'#54172a');ball(13,67-(s>0)*2,9,6,k,{n:.6});for(let i=0;i<4;i++)dot(7+i*4,68-(s>0)*2,1,4,'#4a5a34');line(16,55,14,61,'#5a7040');line(9,56,10,60,'#5a7040');
  /* the keys */
  arc(23,60-(s>0)*2,4,4,0,6.3,'#c09a4a');for(const[p,q,c]of[[21,64,'#ffd257'],[25,65,'#d8a83a'],[28,62,'#ffe9a0'],[18,62,'#d8a83a']]){dot(p,q-(s>0)*2,2,6,c);dot(p+2,q+4-(s>0)*2,1,1,c)}
  /* a small head, sunk between the shoulders */
  const h=y+(a?4:0);ball(41,31+h,8,8,k);limb([[36,37+h,3],[41,39+h,4],[46,37+h,3]],k);poly([[33,30+h],[33,24+h],[38,20+h],[46,21+h],[50,26+h],[49,30+h],[46,25+h],[38,25+h]],'#241c22');line(37,23+h,45,23+h,'#5a4a56');
  dot(36,30+h,4,3,'#0f0c0f');dot(43,30+h,4,3,'#0f0c0f');dot(37,31+h,2,2,a?'#ff5a3a':'#ffe98a');dot(44,31+h,2,2,a?'#ff5a3a':'#ffe98a');line(35,28+h,39,30+h,'#241c22');line(47,28+h,43,30+h,'#241c22');dot(41,33+h,1,2,'#4a5a34');
  dot(36,36+h,10,a?6:4,'#22080c');for(let i=0;i<5;i++)dot(36+i*2,36+h,1,1+(i&1),'#efe8d0');for(let i=0;i<4;i++)dot(37+i*2,(a?41:39)+h,1,1,'#efe8d0');
  poly([[34,43+h],[40,45+h],[34,48+h]],'#1a1418');poly([[48,43+h],[41,45+h],[48,48+h]],'#1a1418');dot(39,44+h,3,3,'#3a2a34')},
 ({limb,ball,poly,dot,line,arc},s,b,a)=>{/* the stoker: he fed the boiler until it grew into him */
  const y=b,I='#565560',k='#6c6a50',O='#4a5a72',hot=a?'#ffe9a0':'#ffc04a';
  /* flues out of his back, and their smoke */
  for(const[p,q,r,t]of[[24,8,4,-1],[54,13,3.5,1]]){for(let i=0;i<3;i++)ball(p-t*(i*2+s)+t*3,q-3-i*4+(i>1?3:0),4-i*.6,3.2-i*.5,i?'#3c3840':'#4c464c',{ink:0});limb([[p+(p<40?5:-4),32+y,r],[p,q+4+y,r]],'#4a4048');dot(p-r-1,q+2+y,r*2+3,3,'#6c5c58');dot(p-r+1,q+1+y,r*2-1,1,'#ff8a2a')}
  limb([[32,60,7],[30+s*2,68,6]],O);limb([[48,60,7],[50-s*2,68,6]],O);limb([[28+s*3,72,3],[33+s*3,72,3]],'#2a2224');limb([[48-s*3,72,3],[53-s*3,72,3]],'#2a2224');
  limb([[40,36+y,16],[40,50+y,18]],I,{n:.5});ball(40,27+y,17,10,k,{n:.7});
  /* where skin meets iron it glows */
  for(const[p,q,u,v]of[[25,28,29,32],[29,32,28,36],[52,27,50,33],[50,33,54,36],[33,24,35,28],[46,24,45,29]])line(p,q+y,u,v+y,'#ff7a2a');for(const[p,q]of[[29,32],[50,33],[35,28]])dot(p,q+y,1,1,'#ffd86b');
  arc(40,37+y,17,5,.3,2.84,'#2c2a32');for(let i=0;i<9;i++){const u=.35+i*.306;dot(Math.round(40+Math.cos(u)*16),Math.round(39+y+Math.sin(u)*5),1,1,'#a8a4a8')}
  /* the fire door */
  ball(40,52+y,14,12,'#3a3438');ball(40,52+y,11,9,'#1a0c0a',{flat:1});ball(40,54+y,10,7,'#b8401a',{flat:1,ink:0});ball(40,56+y,8,5,'#ff8a2a',{flat:1,ink:0});ball(40,58+y,5,3,hot,{flat:1,ink:0});
  for(let i=0;i<5;i++){const u=32+i*4,t=(i*2+s+4)%4;dot(u,47+t+y,2,6-t,'#ff8a2a');dot(u,50+t+y,1,3,hot)}for(let i=0;i<5;i++)dot(31+i*4+(i>2),44+y+(i===0||i===4?2:0),1,17-(i===0||i===4?4:0),'#120a0c');dot(29,51+y,22,1,'#120a0c');dot(53,48+y,4,7,'#8a7a70');dot(54,50+y,2,3,'#3a3438');
  poly([[28,24+y],[32,23+y],[33,40+y],[29,40+y]],O);poly([[49,23+y],[53,24+y],[52,40+y],[48,40+y]],O);
  /* left arm drags, right arm has become the shovel */
  limb([[23,28+y,8],[15,41+y,7],[14,54+s,6]],k,{n:.7});ball(14,59+s,7,6,'#38323a');for(const p of[9,13,17])limb([[p,63+s,2],[p+1,67+s,1.4]],'#38323a');line(17,38+y,14,46+y,'#ff7a2a');line(14,46+y,16,51+s,'#ff7a2a');
  const w=a?-15:0;limb([[57,28+y,8],[64,39+y+w*.6,6.5],[65,49+w,5]],k,{n:.7});line(62,34+y+w*.5,66,43+w,'#ff7a2a');limb([[65,47+w,3],[67,56+w,2.2]],'#7a5230');poly([[60,55+w],[74,53+w],[76,66+w],[70,72+w],[63,68+w]],'#8a8f98');line(63,57+w,72,56+w,'#c8ccd4');for(const[p,q]of[[65,60],[69,62],[67,65],[71,59]]){dot(p,q+w,3,3,'#241c20');dot(p+1,q+w,1,1,'#ff8a2a')}
  /* head: sunk, soot black, lit from inside */
  ball(40,20+y,8,8,'#55503e');limb([[35,25+y,3],[40,28+y,4],[45,25+y,3]],'#55503e');poly([[29,17+y],[31,11+y],[38,8+y],[47,9+y],[51,14+y],[51,18+y]],'#2e2830',{n:.6});dot(28,17+y,25,2,'#1a161a');
  dot(34,19+y,5,3,'#1a0c0a');dot(42,19+y,5,3,'#1a0c0a');dot(35,20+y,3,2,hot);dot(43,20+y,3,2,hot);dot(35,25+y,10,a?5:3,'#ff8a2a');dot(37,26+y,6,1,hot);for(let i=0;i<4;i++)dot(36+i*3,25+y,1,2,'#1a0c0a')},
 ({limb,ball,poly,dot,line,arc},s,b,a)=>{/* the bellhop: thin as a coat stand under everybody's luggage. Something is still inside it */
  const y=b,k='#9aab80',C='#b02c34',T='#2c3048';
  limb([[37,48+y,4],[32+s*3,58,3.2],[35+s*3,70,2.6]],T);limb([[43,48+y,4],[49-s*3,58,3.2],[46-s*3,70,2.6]],T);line(33+s*3,58,35+s*3,69,'#d0a857');line(50-s*3,58,47-s*3,69,'#d0a857');limb([[33+s*3,72,2],[38+s*3,73,1.6]],'#17131a');limb([[45-s*3,72,2],[50-s*3,73,1.6]],'#17131a');
  /* the stack, strapped on and leaning */
  const case_=(x,Y,w,h,q,t)=>{poly([[x+t,Y],[x+w+t,Y-1],[x+w,Y+h],[x,Y+h]],q,{n:.4});line(x+t+1,Y+1,x+w+t-2,Y,'#e0b888');for(const u of[.22,.74]){line(x+t+w*u,Y,x+w*u,Y+h-1,'#33221c',2);dot(x+w*u+t/2,Y+h/2,3,3,'#d8b04a')}};
  case_(12,33+y,27,17,'#7a4a30',0);case_(15,19+y,23,13,'#3c5a56',0);case_(12,7+y,22,11,'#8a6a3a',1);dot(14,32+y,22,1,'#0f0a10');
  /* fingers under one lid, eyes behind another */
  for(let i=0;i<4;i++)limb([[16+i*3,31+y,1.2],[15+i*3,35+y+(i&1)+(a?1:0),1]],'#a8b890',{ink:0});dot(17,18+y,14,2,'#0f0a10');dot(20,18+y,2,1,'#ffe98a');dot(24,18+y,2,1,'#ffe98a');limb([[13,43+y,2.4],[7,46+y+s,2],[6,52+y+s,1.6]],k);for(let i=0;i<3;i++)line(4+i*2,53+y+s,3+i*2,57+y+s,k);
  limb([[40,46+y,6],[42,36+y,7],[43,28+y,7.5]],C);poly([[34,44+y],[47,43+y],[50,52+y],[46,50+y],[43,54+y],[39,50+y],[35,53+y]],'#7a1c26');
  for(let i=0;i<4;i++){dot(39,27+i*5+y,2,2,'#ffd257');dot(46,27+i*5+y,2,2,'#ffd257');dot(41,28+i*5+y,5,1,'#d0a857')}line(36,24+y,37,44+y,'#4a3024',2);line(50,25+y,47,42+y,'#4a3024',2);
  /* a neck too long for the collar, bent under the weight */
  limb([[44,24+y,3.4],[49,17+y,3],[52,13+y,3]],k);dot(41,22+y,8,3,'#d0a857');limb([[52,13+y,6],[54,19+y,4.5]],k);limb([[53,20+y,3.2],[54,a?26+y:24+y,2.6]],'#7f9168');
  dot(49,12+y,4,4,'#120e14');dot(55,12+y,3,4,'#120e14');dot(50,13+y,2,2,'#ff5a4a');dot(56,13+y,1,2,'#ff5a4a');dot(50,19+y,8,a?6:4,'#2a0c12');for(let i=0;i<4;i++){dot(50+i*2,19+y,1,2,'#efe8d0');dot(51+i*2,(a?24:22)+y,1,1,'#efe8d0')}
  poly([[45,9+y],[46,1+y],[57,0+y],[59,8+y]],C);dot(45,7+y,14,2,'#d0a857');dot(50,0+y,3,1,'#ffe08a');line(59,9+y,57,20+y,'#241a20');
  /* one arm hangs to the floor, the other rings */
  limb([[37,28+y,4],[31,42+y,3],[29,55+s,2.6]],C);limb([[29,54+s,2.6],[28,61+s,2.6]],k);for(let i=0;i<4;i++)line(26+i*2,62+s,24+i*2+(i>1),68+s,k);dot(27,53+s,6,2,'#d0a857');
  const w=a?-9:0;limb([[50,28+y,4],[60,34+y+w*.5,3],[66,24+y+w,2.6]],C);ball(67,21+y+w,3,3,k);dot(63,25+y+w,6,2,'#d0a857');poly([[64+(a?3:0),8+y+w+6],[70+(a?3:0),7+y+w+6],[73+(a?4:0),19+y+w],[60+(a?2:0),20+y+w]],'#e0b040');dot(65+(a?3:0),12+y+w,3,1,'#fff0b0');dot(66+(a?5:0),20+y+w,3,3,'#7a5a1a')},
 ({limb,ball,poly,dot,line,arc},s,b,a)=>{/* the thing below: a drowned bulk, mostly mouth */
  const k='#46807a',d='#35625f',p='#c88a92',y=b;
  const arm=(q,r)=>{limb(q.map(([x,Y],i)=>[x,Y,r*(1-i/q.length*.8)]),k,{n:.5});for(let i=1;i<q.length-1;i++){dot(q[i][0]+(q[i][0]<40?1:-2),q[i][1],2,2,p);const n=q[i+1];dot((q[i][0]+n[0])/2+(q[i][0]<40?1:-2),(q[i][1]+n[1])/2,1,2,p)}};
  arm([[22,56],[10,46-s],[7,32+s*2],[13,20+s*2],[a?22:18,a?18:14+s]],5);arm([[58,56],[70,48+s],[74,35-s*2],[69,24-s*2],[a?60:73,a?20:17-s]],5);
  limb([[40,56+y,24],[40,38+y,18],[38,28+y,13]],k,{n:.55});limb([[22,60,9],[58,60,9]],d);
  /* wet folds and barnacles */
  arc(40,34+y,16,8,3.5,5.9,'#8fc4b4');arc(39,27+y,11,7,3.7,5.6,'#a8d8c4');arc(40,42+y,20,10,3.3,4.2,'#2a4f4e');arc(40,42+y,20,10,5.3,6.1,'#2a4f4e');for(const[u,v]of[[20,50],[23,46],[59,48],[61,53],[56,44],[50,21]]){ball(u,v+y,2,2,'#c4bfa4');dot(u,v+y,1,1,'#2a2420')}
  /* the mouth: rings of teeth all the way in */
  const m=a?2:0;ball(40,52+y,16+m,14+m,'#8a4a50');ball(40,52+y,14+m,12+m,'#2a0a12',{flat:1});ball(40,53+y,9,7,'#5a1622');ball(40,54+y,5,4,'#12060a',{flat:1});
  for(let i=0;i<16;i++){const u=i*Math.PI/8+.2;for(const[r,l]of[[14+m,4],[9,2.5]]){const c=Math.cos(u),n=Math.sin(u);if(r<10&&i&1)continue;line(40+c*r,52+y+n*r*.86,40+c*(r-l),52+y+n*(r-l)*.86,'#efe6cc',r>10&&i%2===0?2:1)}}
  /* eyes, none of them a pair */
  for(const[u,v,r]of[[31,30,4],[42,24,5],[52,31,3.4],[35,20,2.6],[48,17,2.4],[25,37,2.4],[57,39,2]]){ball(u,v+y,r+1,r+1,'#2c5452');ball(u,v+y,r,r,'#ffe27a');ball(u+(r>3),v+y+.5,r*.45,r*.6,'#1a0c0c',{flat:1,ink:0});dot(u-r*.5,v-r*.5+y,1,1,'#ffffff')}
  /* weed, and the water it stands in */
  for(const[u,l]of[[17,11],[27,7],[51,8],[63,12]])for(let i=0;i<l;i++)dot(u+Math.round(Math.sin(i*.8+s)),56+i,2,1,i&2?'#3f7a3c':'#2c5a30');
  arm([[26,68],[18,64+s],[12,68],[5,65-s]],4);arm([[54,68],[62,64-s],[68,69],[75,66+s]],4);
  ball(40,72,34,5,'#1f5a66',{n:.8});for(let i=0;i<7;i++)dot(9+i*9+s*2,70+(i%3),6,1,i&1?'#a8dce0':'#6fb8c0');dot(20-s,74,14,1,'#a8dce0');dot(44+s,75,12,1,'#8fd0d8')},
 ({limb,ball,poly,dot,line,arc},s,b,a)=>{/* the old stag: seen from the side. Its hide has rotted off the ribs, and the forest has started on the rest */
  const k='#5e4632',d='#3f2e24',B='#cabfa2',y=b,g=a?4:0;
  const leg=(x,Y,t,q)=>limb([[x,Y,4.4],[x+t*2-1,Y+9,2.8],[x+t*4+1,Y+15,1.9],[x+t*4,71,1.7]],q),hoof=(x,t)=>poly([[x+t*4-2,70],[x+t*4+2,70],[x+t*4+4,75],[x+t*4-3,75]],'#17110f');
  leg(23,50+y,-s,d);hoof(23,-s);leg(50,50+y,s,d);hoof(50,s);
  limb([[17,44+y,2.4],[11,41+y,2],[10,47+y,1.4]],d);
  limb([[20,44+y,9],[33,45+y,10],[46,42+y,11]],k,{n:.8});limb([[17,36+y,3],[31,35+y,3],[45,31+y,5]],'#745a40',{ink:0,n:.9});
  /* the open flank */
  ball(32,46+y,9,6.5,'#2a0f10',{flat:1});for(let i=0;i<5;i++){arc(23+i*4,46+y,3,6,-1.4,1.3,B);}dot(24,40+y,17,1,'#a89a7c');dot(29,50+y,6,2,'#7a1f1c');line(33,52+y,34,57+y,'#7a1f1c');line(29,52+y,29,55+y,'#5a1614');
  leg(17,49+y,s,k);hoof(17,s);leg(45,50+y,-s,k);hoof(45,-s);
  /* neck and mane */
  limb([[47,38+y,9],[53,29+y+g,7],[56,23+y+g,5.5]],k,{n:.9});for(let i=0;i<7;i++)limb([[50+i*1.4-(i>3?1:0),34+y+g+i,2],[49+i*1.5,42+y+g+(i*5%4),.8]],i&1?'#4a3626':'#6a5038',{ink:0});
  /* antlers: old, wide and uneven, hung with moss */
  const A=(q,c)=>limb(q,c||'#a8977a'),e=y+g;
  A([[52,18+e,1.8],[42,14+e,1.7],[34,7+e,1.4],[33,1+e,.8]],'#857658');A([[42,14+e,1.3],[35,15+e,1.1],[29,11+e,.7]],'#857658');A([[38,10+e,1.2],[42,4+e,.7]],'#857658');
  A([[56,18+e,2],[58,10+e,1.8],[52,4+e,1.4],[53,0+e,.7]]);A([[58,11+e,1.6],[66,8+e,1.5],[72,2+e,.8]]);A([[65,8+e,1.3],[64,1+e,.7]]);A([[58,13+e,1.2],[63,14+e,1],[68,12+e,.7]]);A([[54,6+e,1.1],[48,6+e,.8],[46,2+e,.6]]);
  for(const[u,v,l]of[[36,14,9],[42,15,7],[66,9,8],[52,6,5],[31,13,5]])for(let i=0;i<l;i++)dot(u+Math.round(Math.sin(i*.7+s*.8)*.8),v+e+i,i<l-2?2:1,1,i&1?'#4f6b3a':'#6c8a4c');
  /* the head is a skull */
  limb([[52,20+e,2],[47,17+e,1.2]],k);limb([[56,22+e,5.4],[62,26+e,4],[69,30+e,3]],B);limb([[59,30+e,2],[67,(a?36:34)+e,1.6]],'#a89a7c');ball(58,22+e,2.6,2.4,'#1a0c0c',{flat:1,ink:0});dot(58,22+e,2,2,'#ff5a3a');dot(58,22+e,1,1,'#ffd0a0');dot(68,28+e,3,2,'#1a0c0c');line(61,29+e,68,32+e,'#3a2420');for(let i=0;i<3;i++)dot(62+i*2,31+e+(i>>1),1,1,'#fff6dc');line(60,22+e,65,26+e,'#8a7a5e')},
 ({limb,ball,poly,dot,line,arc},s,b,a)=>{/* the conductor: a gaunt old railwayman in a caped greatcoat, stooped and far too long in the arm. His lantern turns red when he whistles a wagon in */
  const y=b,C='#2c3a5c',D='#1f2942',k='#a8a88e',R='#a83038',G='#d8b04a',W='#dcd8c8',L=a?'#ff4a3a':'#3ac86a',l=a?'#ffd8c8':'#d8ffe0';
  /* legs and boots */
  limb([[36,52+y,5],[34+s*2,62,4.2],[33+s*3,70,3.6]],'#34343e');limb([[45,52+y,5],[47-s*2,62,4.2],[48-s*3,70,3.6]],'#34343e');limb([[29+s*3,72.5,2.4],[34+s*3,72,3]],'#17131a');limb([[47-s*3,72,3],[52-s*3,72.5,2.4]],'#17131a');
  /* the coat hangs open, its hem in rags */
  poly([[27,28+y],[53,28+y],[56,48+y],[60,66],[56,63],[54,68],[51,62],[48,65],[45,48+y],[36,48+y],[33,65],[30,62],[27,69],[25,63],[20,67],[24,48+y]],C,{fold:.8,n:.3});
  line(35,50+y,32,63,R);line(46,50+y,49,63,R);
  /* waistcoat, shirt, tie, watch and chain */
  poly([[33,28+y],[48,28+y],[47,50+y],[41,53+y],[34,50+y]],'#6a2a30');poly([[36,26+y],[45,26+y],[41,36+y]],W);poly([[39,28+y],[42,28+y],[43,35+y],[41,38+y],[38,35+y]],'#17131a');for(let i=0;i<3;i++)dot(40,40+i*4+y,2,2,G);
  arc(38,42+y,4,4,.2,2.6,G);limb([[34,46+y,1],[34,50+y+s,1]],G);ball(34,53+y+s,3,3,G);dot(33,52+y+s,3,3,'#f6f1e2');dot(34,52+y+s,1,2,'#17131a');
  /* the lapels and two rows of buttons */
  poly([[28,28+y],[35,27+y],[37,48+y],[29,52+y]],'#364770');poly([[52,28+y],[46,27+y],[44,48+y],[51,52+y]],D);for(let i=0;i<3;i++){dot(31,36+i*5+y,2,2,G);dot(48,36+i*5+y,2,2,G)}
  /* arms: the sleeves gave out before the arms did */
  const u=s*2,w=a?-8:0;limb([[25,31+y,6],[17,41+y,4.6],[14,51+u+w,4]],C);dot(10,51+u+w,9,2,G);dot(10,53+u+w,9,1,R);limb([[14,54+u+w,2.4],[14,58+u+w,2.6]],k);
  /* the lantern: a wire handle, a lid, glass, a foot */
  arc(14,64+u+w,4,5,3.14,6.28,'#c8ccd4');for(let i=0;i<3;i++)line(12+i*2,58+u+w,12+i*2,60+u+w,k);dot(12,62+u+w,5,2,'#5a5f6a');dot(10,64+u+w,9,2,'#8a909c');dot(10,66+u+w,9,7,'#17171c');dot(11,66+u+w,7,6,L);dot(13,67+u+w,3,4,l);dot(10,72+u+w,9,2,'#5a5f6a');
  if(a){limb([[56,31+y,6],[65,36+y,4.6],[60,27+y,3.8]],D)}else{limb([[55,31+y,6],[63,42+y,4.6],[65,53-u,4]],D);dot(61,53-u,9,2,G);dot(61,55-u,9,1,R);limb([[65,56-u,2.4],[65,60-u,2.6]],k);for(let i=0;i<4;i++)line(62+i*2,61-u,62+i*2+(i>1),67-u-(i===3?2:0),k)}
  /* a short cape over the shoulders, torn along the edge */
  poly([[33,22+y],[48,22+y],[57,28+y],[63,38+y],[58,37+y],[56,41+y],[52,36+y],[47,31+y],[41,28+y],[35,31+y],[30,36+y],[26,42+y],[23,37+y],[18,39+y],[24,28+y]],'#364770',{fold:.6,n:.3});line(35,31+y,30,36+y,R);line(47,31+y,52,36+y,R);
  /* a long, hollow face pushed forward on its neck */
  limb([[40,24+y,4],[40,20+y,4]],k);limb([[40,13+y,6.6],[40,20+y,5.6],[40,26+y,4]],k);ball(33.4,16+y,1.6,2.6,k);ball(47,16+y,1.6,2.6,k);
  dot(35,14+y,4,4,'#120e14');dot(42,14+y,4,4,'#120e14');dot(36,15+y,2,2,a?'#ff5a4a':'#ffe98a');dot(43,15+y,2,2,a?'#ff5a4a':'#ffe98a');line(40,15+y,40,19+y,'#c4c4a8',2);dot(39,19+y,4,1,'#6a6a54');line(35,19+y,36,22+y,'#7a7a62');line(46,19+y,45,22+y,'#7a7a62');
  dot(37,23+y,8,a?4:3,'#22080c');for(let i=0;i<4;i++)dot(37+i*2,23+y,1,1,'#efe8d0');
  limb([[31,24+y,1],[35,22+y,2],[40,20.5+y,1.7],[46,22+y,2],[50,24+y,1]],W);
  /* the cap */
  poly([[31,9+y],[29,3+y],[36,0+y],[46,0+y],[52,3+y],[50,9+y]],C);dot(31,7+y,20,3,D);dot(31,7+y,20,1,R);limb([[31,11+y,1.2],[40,12+y,1.8],[50,11+y,1.2]],'#14141a');dot(38,3+y,6,4,G);dot(40,4+y,2,2,'#fff0b0');
  /* the whistle */
  if(a){dot(56,24+y,8,2,G);dot(56,26+y,8,1,R);ball(53,24+y,3.4,3.4,k);dot(44,23+y,7,3,G);dot(47,22+y,4,2,'#fff0b0')}},
 ({limb,ball,poly,dot,line,arc},s,b,a)=>{/* the watchman: he climbed the mast to keep the signal going, and it kept him */
  const y=b,N='#2c3a56',k='#a2ab98',W='#15181f',M='#8a929c',on=a?'#e8f8ff':'#6fc8e8';
  /* the mast in his back, with a dish */
  line(33,46+y,23,4+y,M,2);line(40,44+y,27,4+y,'#6a727c',2);for(let i=0;i<6;i++){const v=8+i*5,p=24+i*1.2,h=3+i*.8;line(p,v+y,p+h,v+4+y,i&1?'#6a727c':M);line(p+h,v+y,p,v+4+y,'#5a626c')}dot(24,0+y,4,4,a?'#ffd0c0':'#ff4a3a');dot(25,0+y,2,2,'#ffffff');
  for(const[v,l]of[[7,8],[12,11]])dot(26-l,v+y,l*2-(v>9?6:0),1,'#c8ccd4');ball(59,16+y,8,9,'#aab2ba');ball(60,17+y,5.5,6.5,'#6a727c',{ink:0});line(59,16+y,66,12+y,'#d8dce0');dot(66,11+y,2,2,on);line(47,26+y,55,20+y,M,2);
  /* cables pour out of him and hold him up */
  for(const[q,c]of[[[[34,38],[20,40+s],[12,54],[8,73]],W],[[[50,38],[64,42-s],[69,57],[73,72]],W],[[[36,46],[25,52],[21,64+s],[14,73]],'#3a2430'],[[[48,46],[57,52],[60,65-s],[67,73]],'#24323a'],[[[44,50],[46,60],[41,67],[44,74]],W]])limb(q.map((v,i)=>[v[0],v[1]+(i<2?y:0),2.4-i*.25]),c);
  limb([[37,52+y,5],[34+s*2,62,4],[33+s*3,71,3.2]],'#1f2738');limb([[46,52+y,5],[49-s*2,62,4],[50-s*3,71,3.2]],'#1f2738');limb([[30+s*3,73,2.4],[35+s*3,73,2.4]],'#0f0f14');limb([[48-s*3,73,2.4],[53-s*3,73,2.4]],'#0f0f14');
  limb([[41,50+y,9],[41,38+y,11],[41,30+y,11]],N);poly([[30,46+y],[52,46+y],[55,60+y],[51,57+y],[48,62+y],[44,57+y],[39,61+y],[35,57+y],[29,60+y]],'#202b42',{fold:.9});
  /* the chest is a radio */
  poly([[33,31+y],[50,31+y],[49,48+y],[34,48+y]],'#3a3f48');dot(35,33+y,13,5,'#0f1418');for(let i=0;i<6;i++)dot(36+i*2,34+y+(i*3+s+3)%3,1,3-(i*3+s+3)%3,on);dot(36+((s+1)*4|0),33+y,1,5,'#ff5a3a');for(let j=0;j<3;j++)for(let i=0;i<6;i++)dot(35+i*2,40+j*2+y,1,1,'#120e14');for(const p of[35,40,45]){dot(p,46+y,2,1,'#d8b04a')}
  /* arms: one reaches, one is wound round a loudspeaker */
  const w=a?-16:s;limb([[31,30+y,6],[21,38+y+(a?-6:0),4.6],[16,50+w,4]],N);limb([[16,49+w,3.6],[14,57+w,3.4]],k);for(let i=0;i<4;i++)line(11+i*2,59+w,9+i*2+(i>1?2:0),64+w,k);limb([[25,34+y+(a?-3:0),1.4],[18,40+y+(a?-8:0),1.4],[19,46+w,1.4],[13,48+w,1.4]],W);
  limb([[51,30+y,6],[60,40+y,4.6],[61,51-s,4]],N);ball(61,54-s,3.4,3.4,k);poly([[58,52-s],[64,52-s],[70,64-s],[53,64-s]],'#9aa2aa');ball(61.5,64-s,8,2.6,'#22262c');dot(57,63-s,9,1,'#5a626c');limb([[56,35+y,1.4],[63,41+y,1.4],[58,47-s,1.4]],W);
  /* a face with somebody else's voice in it */
  limb([[41,17+y,7],[41,23+y,5.6]],k);const m=a?6:4;ball(41,25+y,4.6,m,'#120e14',{flat:1});for(let j=0;j<m-1;j++)dot(38,23+y+j*2,7,1,'#7a828a');dot(35,16+y,4,3,'#120e14');dot(43,16+y,4,3,'#120e14');dot(36,16+y,2,2,on);dot(44,16+y,2,2,on);
  poly([[32,13+y],[33,8+y],[41,6+y],[50,8+y],[51,13+y]],'#25304a');dot(31,13+y,20,2,'#0f1420');dot(39,8+y,5,3,'#d8b04a');ball(32,18+y,2.8,4,'#2a2f36');ball(50,18+y,2.8,4,'#2a2f36');dot(31,17+y,2,2,'#ff4a3a');limb([[32,21+y,1],[33,27+y,1],[37,29+y,1]],W);if(a)for(const r of[12,16])for(const t of[2.7,-.45])arc(41,17+y,r,r,t,t+.9,'#8fd8f0')}
];
/* the pose is for the moment before a hit. While it runs, a boss keeps walking */
const BOSSPOSE=['cast','blow','tune','tell','aim','slam'],BC=[];
const bossArt=(b,f)=>{const i=b*5+f;return BC[i]||(BC[i]=(()=>{const q=brush(BOSSW,BOSSH);BOSSART[b](q,[0,1,0,-1,0][f],f&1,f===4);const c=form(q.done());return{c,w:whiten(c)}})())};
/* painted behind the fade between floors, so the fight doesn't stutter when it walks in */
const readyBoss=r=>{if(S.M.deep&&bossFloor(r))for(let f=0;f<5;f++)bossArt(bossAt(r),f)};
function drawBoss(z,ox,oy){if(z.under)return;if(z.b===7)return drawForty(z,ox,oy);
 const A=bossArt(z.b,BOSSPOSE.includes(z.mode)||z.wind>0?4:(z.anim|0)&3),c=z.hit>0||(z.mode==='tell'&&(z.tt*16|0)&1)?A.w:A.c,x=Math.round(z.x-ox),l=z.atk>0?3:0,y=Math.round(z.y-oy)+l-(z.mode==='cast'?Math.abs(Math.sin(S.t*22)*3)|0:0);
 if(x<-60||x>VW+60||y<-20||y>VH+90)return;g.fillStyle='#0007';g.fillRect(x-22,y-3,44,7);g.fillRect(x-16,y-5,32,11);if(z.flip){g.save();g.translate(x,0);g.scale(-1,1);g.drawImage(c,-BOSSX,y-BOSSY+2);g.restore()}else g.drawImage(c,x-BOSSX,y-BOSSY+2)}
