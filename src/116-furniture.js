/* ===== 5m2. Furniture seen from above =====
   You look down on every room from the south, at a slant: most of what you see of a thing is its top, then a little of its south side.
   So lids, tops and backs show, and a door or a lock faces whoever would use it, not the camera. brush() (205-boss-art.js) does the round shapes.
   A thing fills the tiles that block you. What looks solid stays inside them, apart from a few pixels of height */
const painted=({g},X,Y,w,h,f)=>{const q=brush(w,h);f(q);g.drawImage(q.done(),X,Y)};
/* a soft, round shadow on the ground, in place of a dark bar */
const underneath=(R,cx,cy,rx,ry,q='#0004')=>{for(const k of[1,.8])for(let j=-Math.floor(ry*k);j<=ry*k;j++){const s=Math.round(rx*k*Math.sqrt(1-(j/(ry*k+.01))**2));if(s>0)R(Math.round(cx)-s,Math.round(cy)+j,s*2,1,q)}};
/* M(x,y,w,h,color) paints in the thing's own corner, so a caller can turn it around. 50 by 29, its head at the left. v 1 is unmade */
const singleBed=(M,v,q=['#2f5570','#c09a54'])=>{const I='#0d0b10',c=q[0],hi=shade(c,1.4),lo=shade(c,.72);
 M(5,-6,45,29,I);M(6,-5,42,22,'#cfc6b0');M(6,-5,42,1,'#f4efe0');M(6,17,42,5,'#5f3820');M(6,17,42,1,'#94603c');
 M(7,-2,12,16,'#9c9482');M(8,-1,10,13,'#f6f1e2');M(8,10,10,2,'#d8cfb8');M(11,3,4,5,'#e6dec9');
 if(v===1){M(22,-5,26,10,c);M(26,5,22,12,c);M(22,-5,26,2,hi);M(20,-3,3,9,'#f4efe0');M(23,5,4,8,'#f4efe0');M(30,0,1,12,lo);M(37,2,1,11,lo)}
 else{M(20,-5,5,22,'#f4efe0');M(25,-5,23,22,c);M(25,-5,23,2,hi);M(25,-3,1,20,lo);M(39,-5,2,22,q[1]);M(43,-5,1,22,q[1])}
 M(24,14,24,4,lo);M(0,-13,6,36,I);M(1,-12,4,34,'#7a4a2c');M(1,-12,4,2,'#b0744a');M(4,-10,1,31,'#5a3420');M(47,-8,4,31,I);M(48,-7,2,29,'#8a5632');M(48,-7,2,1,'#b0744a')};
/* a trunk standing north to south, 17 by 26. Its locks are on the right */
const standTrunk=(M,c)=>{const I='#0d0b10';M(1,21,17,7,'#0006');M(0,0,17,26,I);M(1,1,15,18,c);M(1,1,4,18,shade(c,.82));M(6,1,5,18,shade(c,1.22));M(13,1,3,18,shade(c,.7));M(1,1,15,1,shade(c,1.5));M(1,19,15,1,I);M(1,20,15,5,shade(c,.6));M(6,21,5,2,'#2a1c14');
 for(const b of[4,14]){M(1,b,15,2,shade(c,.45));M(7,b,3,2,shade(c,.62))}for(const b of[1,17])for(const a of[1,14])M(a,b,2,2,'#c9a04e');M(15,9,3,4,I);M(15,10,2,2,'#e0b850')};
/* a trunk lying west to east, 22 by 20, locks to the north, so the camera sees its plain back */
const lyingTrunk=(M,c)=>{const I='#0d0b10';M(1,17,22,6,'#0006');M(0,1,22,20,I);M(1,2,20,12,c);M(1,2,20,3,shade(c,.86));M(1,5,20,4,shade(c,1.22));M(1,12,20,2,shade(c,.75));M(1,14,20,1,I);M(1,15,20,5,shade(c,.6));for(const a of[4,15]){M(a,2,3,18,shade(c,.45));M(a,5,3,4,shade(c,.62))}for(const a of[1,19])for(const b of[2,12])M(a,b,2,2,'#c9a04e');M(9,0,4,3,I);M(10,1,2,2,'#e0b850')};
/* a flat suitcase with its handle at the top */
const suitcase=(M,c,w,h)=>{const I='#0d0b10';M(1,h-1,w,5,'#0006');M(w/2-5|0,-3,10,4,I);M((w/2-3)|0,-2,6,2,'#5a4a3c');M(0,0,w,h+1,I);M(1,1,w-2,h-5,c);M(1,1,w-2,1,shade(c,1.45));M(1,h-4,w-2,4,shade(c,.62));M(3,3,w-6,1,shade(c,.78));M(3,h-7,w-6,1,shade(c,.78));for(const a of[4,w-6])M(a,1,2,h-5,shade(c,.7));M(w-9,5,4,3,'#d8cfb8')};
/* a bed standing north to south, its head at the north. o.frame is wood or metal, o.two a double, o.fold a second blanket over the foot, o.v 1 unmade */
const uprightBed=(R,X,Y,w,h,q,o={})=>{const I='#0d0b10',f=o.frame||'#7a4a2c',P=(a,b,l,t,c)=>R(X+a,Y+b,l,t,c),hi=shade(q,1.35),lo=shade(q,.74),n=o.two?2:1,p=(w-6-(n-1)*2)/n|0;
 P(2,h-1,w-1,5,'#0006');P(1,2,w-2,h-4,I);P(2,3,w-4,h-7,'#ece6d6');
 P(0,-7,w,12,I);P(1,-6,w-2,4,shade(f,1.25));P(1,-6,w-2,1,shade(f,1.7));P(1,-2,w-2,6,shade(f,.8));if(o.metal)for(let i=0;i<(w-4)/5;i++)P(3+i*5,-2,2,6,I);else for(let i=1;i<=n;i++)P(i*w/(n+1)|0,-2,1,6,shade(f,.55));
 for(let i=0;i<n;i++){const a=3+i*(p+2);P(a,4,p,10,'#a89f8c');P(a,4,p,9,'#fbf7ea');P(a+2,7,p-5,4,'#e6dfcc');P(a+3,8,p-8,1,'#cfc6b0')}
 if(o.v===1){P(2,20,w-4,h-25,q);P(2,15,w/2|0,6,q);P(2,15,w/2|0,1,hi);P(w/2|0,17,(w/2|0)-2,4,'#cfc6b0');P(w/2|0,20,(w/2|0)-2,1,hi);P(5,22,1,h-30,lo);P(w-8,25,1,h-33,lo)}
 else{P(2,15,w-4,5,'#f8f3e4');P(2,19,w-4,1,'#b8ad96');P(2,20,w-4,h-25,q);P(2,20,w-4,1,hi);P(6,24,1,h-33,lo);P(w-9,22,1,h-32,lo)}
 P(2,21,1,h-26,hi);P(w-3,21,1,h-26,lo);if(o.fold){P(2,h-17,w-4,9,o.fold);P(2,h-17,w-4,1,shade(o.fold,1.4));P(2,h-9,w-4,1,shade(o.fold,.6))}
 P(0,h-7,w,7,I);P(1,h-6,w-2,2,shade(f,1.35));P(1,h-4,w-2,3,shade(f,.75));if(o.metal)for(const a of[2,w-5]){P(a,h-1,3,3,I);P(a+1,h-1,1,2,'#8a9296')}};
/* a nightstand from above: a round lamp on its top, and the drawer below */
const nightstand=(R,X,Y)=>{const I='#0d0b10';R(X+1,Y+18,18,4,'#0006');R(X,Y-1,18,20,I);R(X+1,Y,16,12,'#8a5632');R(X+1,Y,16,1,'#b87c4c');R(X+1,Y+12,16,6,'#5f3820');R(X+2,Y+13,14,4,'#74462a');R(X+8,Y+14,3,2,'#e0b850');
 R(X+3,Y-2,9,11,I);R(X+2,Y,11,7,I);R(X+4,Y-1,7,9,'#f0c878');R(X+3,Y,9,7,'#f0c878');R(X+4,Y,6,5,'#ffe6a8');R(X+6,Y+2,3,3,'#fffbe6');R(X+13,Y+6,3,4,'#e8e2cf')};
/* a chair from above: seat, and a back on the side away from the table. d: n, s, e or w is where its back is */
const chairAt=(R,x,y,d,c='#7a4a2c')=>{const I='#0d0b10',v=d==='n'||d==='s';R(x-1,y-1,v?12:11,v?11:12,I);R(x,y,v?10:9,v?9:10,shade(c,.85));R(x+2,y+2,v?6:5,v?5:6,shade(c,1.2));const b={n:[0,0,10,3],s:[0,6,10,3],w:[0,0,3,10],e:[6,0,3,10]}[d];R(x+b[0],y+b[1],b[2],b[3],shade(c,.6));R(x+b[0],y+b[1],b[2],1,shade(c,1.4))};
Object.assign(FURN,{
 /* ----- the woods ----- */
 tent(K,X,Y,w,h){const{R,X_}=K,q=X>10*TS?['#4f7f6c','#6a9a86','#2c4a3e']:['#b8692f','#d88a48','#74401c'];underneath(R,X+w/2,Y+h-4,w/2+1,9);
  for(const[a,b,c,d]of[[9,8,1,2],[63,8,70,2],[6,48,0,53],[66,48,71,53]]){const n=8;for(let i=0;i<=n;i++)R(X+a+(c-a)*i/n|0,Y-4+(b+(d-b)*i/n|0),1,1,'#c9c0a4');R(X+c-1,Y-4+d,2,3,'#8a8f98')}
  painted(K,X,Y-8,w,h+10,({poly,line,dot})=>{poly([[36,3],[36,30],[5,54],[10,14]],X_?'#c8d8e4':q[1],{n:.35});poly([[36,3],[62,14],[67,54],[36,30]],q[0],{n:.35});poly([[36,28],[67,54],[5,54]],q[2]);poly([[36,34],[46,54],[27,54]],'#120d10',{flat:1});poly([[36,33],[29,54],[22,54]],q[1],{ink:0});
   line(36,3,36,29,shade(q[1],1.25));line(23,9,20,42,shade(q[1],.8));line(49,9,52,42,shade(q[0],.75));line(8,34,36,17,shade(q[1],.82));line(64,34,37,17,shade(q[0],.78));dot(35,1,3,3,'#8a8f98');dot(35,28,3,3,'#8a8f98')})},
 hearth(K,X,Y,w,h){const{R}=K;underneath(R,X+w/2,Y+h/2+4,25,20);painted(K,X,Y-6,w,h+8,({ball,limb,poly,line,dot})=>{ball(24,31,19,15,'#1a1412',{flat:1});ball(24,33,14,10,'#3a2620',{ink:0,n:.9});
  for(let i=0;i<11;i++){const u=i*Math.PI*2/11+.2;ball(24+Math.cos(u)*18,31+Math.sin(u)*14,4.6+(i*3%4)*.35,4+(i*5%3)*.4,i%3?'#7c818a':'#696d76')}
  limb([[14,38,2.6],[33,28,2.4]],'#5f3c26');limb([[34,38,2.6],[16,27,2.4]],'#4a2f1e');limb([[24,41,2.4],[25,28,2]],'#6b4630');for(const[a,b]of[[17,35],[30,35],[22,39],[27,37]])dot(a,b,2,1,'#ff8a2a');
  poly([[24,15],[28,22],[29,30],[26,35],[21,35],[18,30],[20,22]],'#ff9a34',{flat:1,ink:0});poly([[24,23],[26,28],[25,33],[22,34],[21,30]],'#ffe08a',{flat:1,ink:0})})},
 log(K,X,Y,w,h){const{R}=K;underneath(R,X+w/2,Y+h-3,w/2,5);painted(K,X,Y-2,w,h+2,({limb,ball,line,dot,arc})=>{limb([[w*.4,8,2.6],[w*.4+5,2,2]],'#5a412c');limb([[8,14,7.4],[w-9,14,8.2]],'#6a4c34',{n:.7});
  for(let i=0;i<w/11;i++){const a=8+i*11+(i*7%5);line(a,9+i*5%9,a+5+i%3,9+i*5%9,'#3a291b')}for(let i=0;i<3;i++)dot(6+i*4,8-(i&1),5,2,i&1?'#5d8048':'#4a6a3a');dot(w*.62,7,7,2,'#4a6a3a');
  ball(w-7,14,5,8.2,'#b08a5a');arc(w-7,14,3,5.4,0,6.3,'#8a6640');arc(w-7,14,1.4,2.6,0,6.3,'#8a6640');line(w-7,14,w-5,18,'#6a4a2c')})},
 rock(K,X,Y,w,h){const{R,X_}=K,f=(X/TS+Y/TS)%2?1:-1,x=a=>24+f*(a-24);underneath(R,X+w/2,Y+h-5,24,9);
  painted(K,X,Y-8,w,h+10,({poly,line,dot})=>{const P=(l,q,o)=>poly(l.map(([a,b])=>[x(a),b]),q,o);P([[2,38],[5,22],[14,8],[28,3],[41,11],[46,28],[44,48],[34,55],[14,54],[4,49]],'#4c5058',{n:.6});
   P([[7,21],[15,8],[28,4],[39,12],[31,22],[17,25]],X_?'#dfeaf3':'#9da2aa',{n:.6});P([[3,37],[7,22],[17,25],[21,43],[14,53],[4,48]],'#7a7f88',{n:.6,ink:0});P([[17,25],[31,22],[36,40],[31,54],[15,53],[21,43]],'#646872',{n:.6,ink:0});
   const L=(a,b,c,d,q)=>line(x(a),b,x(c),d,q);L(17,25,31,22,'#b8bcc4');L(17,25,21,43,'#8d929b');L(31,22,40,12,'#7a7f88');L(31,22,36,40,'#3a3e46');L(25,30,28,38,'#3e424a');L(28,38,26,46,'#3e424a');L(9,30,13,36,'#565a64');
   for(const[a,b,l]of[[7,45,9],[9,42,6],[12,48,8],[33,48,7],[17,10,7],[20,8,5]])dot(x(a)-(f<0?l:0),b,l,2,b&1?'#5d8048':'#46603a')});
  for(let i=0;i<9;i++)R(X+3+i*5,Y+h-4+(i*3%4),1,4,i&1?'#4f7040':'#3c5a34')},
 /* the trunk only. The crown is drawn over people: drawCrowns() */
 oak(K,X,Y,w,h){const{R}=K;underneath(R,X+w/2,Y+h-6,27,11);painted(K,X-2,Y-12,w+4,h+16,({limb,ball,line,dot})=>{const q='#5a4230';for(const[a,b,r]of[[5,55,2.4],[47,54,2.2],[16,60,2.4],[37,60,2.6]])limb([[26,42,8],[a+(26-a)*.4,50,4.6],[a,b,r]],q,{n:.7});
  limb([[26,4,9],[25,22,9.6],[26,44,12]],q,{n:.7});for(let i=0;i<7;i++){const a=18+i*2.6;line(a,3+i*5%9,a+(i%3)-1,16+i*7%11,'#36261a');line(a+1,26+i*3%7,a+(i-3)*.6,44+i%4,'#36261a')}line(19,6,18,34,'#7f6048');line(21,24,20,40,'#7f6048');ball(29,28,3.4,5,'#1a120e',{flat:1});line(26,25,27,32,'#7f6048');for(const[a,b,l]of[[13,48,6],[15,46,4],[33,52,6]])dot(a,b,l,2,'#4a6a3a')})},
 cot({R},X,Y,w){R(X+2,Y+22,w-2,5,'#0006');singleBed((a,b,l,t,q)=>R(X-1+a,Y+b,l,t,q),0,['#7a3a34','#d8b878'])},
 truck(K,X,Y,w,h){const{R}=K;R(X+4,Y+h-6,w-4,11,'#0006');R(X+w,Y+6,4,h-8,'#0005');for(const b of[8,h-32])for(const a of[-2,w-5]){R(X+a,Y+b,7,19,'#0d0b10');for(let i=0;i<4;i++)R(X+a+1,Y+b+2+i*4,5,2,'#2a2a30')}
  const G='#4f6a4a',I='#0d0b10',P=(a,b,l,t,q)=>R(X+a,Y+b,l,t,q);P(3,-7,w-6,h+6,I);P(1,-3,w-2,h-2,I);P(2,-3,w-4,h-4,G);P(4,-6,w-8,4,G);
  /* hood, bumper and lights */
  P(4,-6,w-8,2,'#8a9088');P(5,-4,8,3,'#ffe9a0');P(w-13,-4,8,3,'#ffe9a0');P(2,-2,3,h-8,'#6f8c68');P(w-5,-2,3,h-8,'#364a34');P(13,1,1,15,'#3c5238');P(w-14,1,1,15,'#3c5238');P(15,0,w-30,2,'#66825f');P(20,5,8,2,'#3c5238');
  /* windshield, roof with a light bar, rear window, mirrors */
  P(5,18,w-10,11,I);P(7,19,w-14,9,'#22343e');P(9,20,11,3,'#6f909e');P(9,23,6,2,'#4a6673');P(6,29,w-12,18,I);P(7,29,w-14,17,'#5f7d58');P(7,29,w-14,2,'#83a07a');P(7,44,w-14,2,'#40573c');P(10,34,w-20,6,I);P(11,35,9,4,'#ffb14a');P(20,35,8,4,'#d8dcd4');P(28,35,9,4,'#ffb14a');P(8,47,w-16,4,'#22343e');P(-4,20,6,4,I);P(-3,21,4,2,'#8a9088');P(w-2,20,6,4,I);P(w-1,21,4,2,'#8a9088');
  /* the load bed is sunk between its sides: a spare wheel, a rope and a shovel */
  P(5,52,w-10,h-61,I);P(7,55,w-14,h-66,'#2c362a');P(7,53,w-14,3,'#171c16');for(let i=0;i<5;i++)P(10+i*7,56,2,h-67,'#3a4636');P(9,h-28,14,14,I);P(10,h-27,12,12,'#2a2a30');P(13,h-24,6,6,'#7a808a');P(15,h-22,2,2,I);P(w-14,57,3,16,'#9a7248');P(w-16,72,7,8,'#7a808a');
  P(4,h-9,w-8,5,'#5f7d58');P(4,h-9,w-8,1,'#83a07a');P(4,h-7,5,3,'#c83a30');P(w-9,h-7,5,3,'#c83a30');P(19,h-7,10,3,'#d8d4c0')},
 /* a concrete storm pipe that lies on its side and comes through the fence. Its mouth faces east, so you see it edge on. The water in it runs out: spring() in 090 */
 culvert(K,X,Y,w,h){const{R}=K,L=X+3,l=w+1,top=Y-6,d=40;R(L+4,top+d-3,l+3,8,'#0006');for(let j=0;j<d;j++){const v=(j-d/2+.5)/(d/2),k=.42+.72*Math.sqrt(Math.max(0,1-(v+.4)*(v+.4)/1.96));R(L,top+j,l,1,j===0||j===d-1?'#0d0b10':shade('#74787d',k));}
  /* a thick block of concrete holds it where it leaves the water works */
  R(L-14,top-7,20,d+15,'#0d0b10');R(L-13,top-6,18,d+13,'#7c8084');R(L-13,top-6,18,3,'#a8acb0');R(L+2,top-6,3,d+13,'#565a5e');for(let i=0;i<5;i++)R(L-11+i*3,top+d+1-i%2*2,3,3,'#46603a');
  painted(K,L+l-12,top-2,26,d+6,({ball,dot,arc})=>{ball(11,22,9.4,21.4,'#a4a8ae');ball(12,22,6.6,17.4,'#0b0c10',{ink:0,flat:1});for(let i=0;i<5;i++)dot(9+i%2,9+i*4,1,3,'#22262c');dot(8,32,10,6,'#1f4450');dot(9,32,8,1,'#5f98a4');for(const[a,b]of[[4,10],[3,28],[5,35]])dot(a,b,3,2,'#5d8048')})},
 /* ----- the hotel ----- */
 /* top loaders with their backs to the wall behind them. One stands open */
 wash(K,X,Y,w,h){const{R}=K;R(X+2,Y+h-1,w-2,5,'#0005');for(let i=0;i<w/24;i++){const x=X+i*24,P=(a,b,l,t,q)=>R(x+a,Y+b,l,t,q),I='#0d0b10';P(0,1,24,h-1,I);P(1,2,22,h-4,'#d3dada');P(1,2,22,2,'#f2f6f4');P(1,2,1,h-4,'#eef2f0');P(22,2,1,h-4,'#98a4a6');
   if(i===3){P(3,20,18,14,I);P(4,21,16,12,'#e6ecea');P(4,21,16,1,'#fff');P(3,5,18,15,I);P(4,6,16,13,'#8a989c');P(6,7,12,11,'#1c2a34');P(7,10,8,6,'#7a3a3e');P(11,9,5,5,'#5f7a9c');P(8,14,6,3,'#d8d2c0')}
   else{P(3,6,18,27,'#aab6b8');P(4,7,16,25,'#e6ecea');P(4,7,16,1,'#fff');P(5,26,14,5,'#d0d8d8');P(8,8,8,2,'#7f8c90')}
   P(1,h-12,22,1,'#8a989c');P(1,h-11,22,9,'#5a686e');P(1,h-11,22,1,'#8fa0a6');P(3,h-9,5,5,I);P(4,h-8,3,3,'#e6ecea');P(10,h-8,6,3,'#22343a');P(18,h-8,3,3,i&1?'#ff5a4a':'#5dff8a')}},
 /* barrels on their sides in a cradle. You see the staves, the hoops and a bit of the front with its tap */
 casks(K,X,Y,w,h){const{R}=K,n=w/24;R(X+2,Y+h-1,w-2,5,'#0006');R(X,Y+14,w,9,'#0d0b10');R(X+1,Y+15,w-2,7,'#4a2f1e');R(X+1,Y+15,w-2,1,'#7a5236');painted(K,X,Y-12,w,36,({poly,ball,line,dot})=>{for(let i=0;i<n;i++){const x=i*24+11.5;poly([[x-7,3],[x+7,3],[x+9.6,8],[x+10.8,15],[x+9.4,25],[x-9.4,25],[x-10.8,15],[x-9.6,8]],'#96653f',{n:.3});for(const a of[-6,-2,2,6])line(x+a*.85,4,x+a*1.1,24,'#6d452a');
   for(const[b,r]of[[6,8.4],[12,10],[19,10]]){dot(x-r,b,r*2+1,2,'#4a4a54');dot(x-r+2,b,5,1,'#8a8a94')}ball(x,26,9.4,6,'#4a4a54');ball(x,26,8,4.8,'#84573a',{ink:0});for(const a of[-4,0,4])line(x+a,22+Math.abs(a)*.3,x+a,30-Math.abs(a)*.3,'#5a3820');dot(x-1,26,3,3,'#e0b850');dot(x-.5,29,2,3,'#a8802f')}})},
 /* a double rack, taller than you: boards on top, and the necks of the bottles sticking out over both aisles */
 rack({R,B},X,Y,w,h){const I='#0d0b10',P=(a,b,l,t,q)=>R(X+a,Y+b,l,t,q);P(3,h-1,w-3,6,'#0006');P(4,-9,w-8,h+8,I);
  for(let j=0;j<(h-22)/8;j++){const y=-6+j*8;for(const s of[0,1]){const v=(j*5+s*3+X/24)%7|0,q=['#2f5a3c','#6a2a36','#3a4a2c','#7a662c'][v%4];P(s?w-9:1,y,8,6,I);P(s?w-8:2,y+1,6,4,'#2a1a12');if(v===5)continue;P(s?w-9:3,y+1,6,4,shade(q,1.15));P(s?w-9:3,y+1,6,1,shade(q,1.7));P(s?w-4:0,y+2,4,2,q);P(s?w-2:0,y+2,2,2,v&1?'#c9a04e':'#a83038')}}
  P(9,-8,w-18,h-9,'#6b4630');P(9,-8,w-18,2,'#9a6a48');for(let i=1;i<4;i++)P(9+i*(w-18)/4,-8,1,h-9,'#4a2f1e');for(let j=1;j<4;j++)P(9,-8+j*(h/4|0),w-18,2,'#543420');P(8,-8,1,h-9,'#8a5a38');P(w-9,-8,1,h-9,'#3a2417');
  P(15,14,8,16,I);P(16,15,6,9,'#3a6a48');P(18,24,2,5,'#2f5a3c');P(16,15,2,8,'#6a9a78');P(14,h*.55|0,17,12,I);P(15,(h*.55|0)+1,15,10,'#a8804c');P(15,(h*.55|0)+5,15,1,'#7a5a34');
  P(4,h-18,w-8,17,I);P(5,h-17,w-10,14,'#5f3c26');P(5,h-17,w-10,1,'#8a5a38');for(let i=0;i<4;i++)P(8+i*9,h-14,6,8,'#4a2d1b');P(w/2-6,h-13,12,5,'#d8b878')},
 /* the ballroom's chandelier where it fell: two bent rings, eight arms, candles, and the chain it hung by */
 lustre(K,X,Y,w,h){const{R,r}=K;underneath(R,X+w/2,Y+h/2+6,37,31,'#0005');
  painted(K,X-2,Y-8,w+4,h+12,({limb,ball,line,dot,arc})=>{const cx=38,cy=43,G='#b08a3a',ring=(a,b,t,k,q)=>limb(Array.from({length:25},(_,i)=>{const u=i*TAU/24;return[cx+Math.cos(u)*(a+Math.sin(u*2+1)*k),cy+Math.sin(u)*(b+Math.cos(u*3)*k),t]}),q);
   ball(cx,cy+1,30,26,'#2a1c14',{flat:1});ring(32,27,3,1.6,G);for(let i=0;i<8;i++){const u=i*TAU/8+.2;limb([[cx,cy,2.4],[cx+Math.cos(u)*16,cy+Math.sin(u)*12-3,1.6],[cx+Math.cos(u)*31,cy+Math.sin(u)*26,2]],i&1?'#c09a44':'#8a6a2c')}ring(16,13,2.2,1,'#d0a84c');
   ball(cx,cy,8,7,'#c09a44');ball(cx,cy-1,4,3.4,'#f0d488',{ink:0});
   for(let i=0;i<8;i++){const u=i*TAU/8+.2,a=cx+Math.cos(u)*32,b=cy+Math.sin(u)*27;ball(a,b,4,3.4,'#e0b84a');if(i!==2&&i!==5){limb([[a,b-1,1.6],[a+(i%3-1),b-7,1.6]],'#efe6cc');dot(a+(i%3-1),b-10,1,2,'#3a2c20')}}
   for(let i=0;i<9;i++)arc(cx+4+i*3.4,cy-7-i*3.6+(i>5?(i-5)*2:0),2,1.6,0,6.3,i&1?'#8a8f98':'#c8ccd4')});
  for(let i=0;i<46;i++){const u=r()*TAU,d=10+r()*26,a=w/2+Math.cos(u)*d|0,b=h/2+Math.sin(u)*d*.85|0;R(X+a,Y+b,2,3,i%3?'#cfe4f0':'#8fb0c8');R(X+a,Y+b,1,1,'#fff')}},
 /* ----- the train and its stations ----- */
 /* one tile, one or two pieces, none of them facing you */
 bags({R},X,Y,w,h){const C=['#7a4a2c','#3f5f4a','#8a6a34','#5a3a5e','#6a3a34'];for(let j=0;j<h/TS;j++)for(let i=0;i<w/TS;i++){const x=X+i*TS,y=Y+j*TS,k=(i*3+j*2+X/TS*2+Y/TS)%4,c=C[(i*3+j*4+X/TS)%5],M=(a,b,l,t,q)=>R(x+a,y+b,l,t,q),at=(a,b)=>(p,q,l,t,z)=>M(a+p,b+q,l,t,z);
  if(k===0)lyingTrunk(at(1,0),c);else if(k===1){standTrunk(at(0,-3),c);M(18,12,6,12,'#0d0b10');M(19,13,4,8,C[(i+j+2)%5]);M(19,13,4,1,'#d8cfb8')}else if(k===2){suitcase(at(1,1),c,22,21);suitcase(at(4,-3),C[(i+j+1)%5],16,14)}else suitcase(at(1,0),c,22,22)}},
 /* a table for two, a chair at each end. All three stand on the tiles that block you */
 table({R},X,Y,w,h){R(X+2,Y+h-3,w-2,6,'#0006');chairAt(R,X+1,Y+5,'w','#8a3a40');chairAt(R,X+w-10,Y+5,'e','#8a3a40');const x=X+9,l=w-18;R(x-1,Y-2,l+2,h,'#0d0b10');R(x,Y-1,l,h-8,'#ece6d6');R(x,Y-1,l,1,'#fff');R(x,Y+h-9,l,6,'#c4bba4');for(let i=0;i<l/5;i++)R(x+2+i*5,Y+h-9,1,6,'#a39a84');
  R(x+l/2-3,Y+1,6,7,'#0d0b10');R(x+l/2-2,Y+2,4,5,'#ffd98a');for(const a of[1,l-10]){R(x+a,Y+3,9,8,'#a8a08c');R(x+a+1,Y+3,7,7,'#fff');R(x+a+3,Y+5,3,3,a>1?'#a8402f':'#dcd6c6')}},
 /* the same on one tile, in the Rail yard's dining car */
 cafe({R},X,Y,w,h){R(X+2,Y+h-3,w-2,6,'#0006');chairAt(R,X+1,Y+5,'w','#8a3a40');chairAt(R,X+14,Y+5,'e','#8a3a40');R(X+5,Y-3,14,25,'#0d0b10');R(X+6,Y-2,12,16,'#ece6d6');R(X+6,Y-2,12,1,'#fff');R(X+6,Y+14,12,7,'#c4bba4');for(let i=0;i<3;i++)R(X+8+i*4,Y+14,1,7,'#a39a84');R(X+10,Y-1,4,5,'#0d0b10');R(X+11,Y,2,3,'#ffd98a');R(X+8,Y+6,8,7,'#a8a08c');R(X+9,Y+6,6,6,'#fff');R(X+11,Y+8,2,2,'#a8402f')},
 /* ----- basements ----- */
 /* a riveted drum on a brick bed, lying toward you: its round front has the fire door and two dials, the flue leaves at the back */
 boiler(K,X,Y,w,h){const{R}=K,m=w/2,I='#0d0b10';R(X+4,Y+h-2,w-3,8,'#0006');R(X,Y+12,w,h-13,I);R(X+1,Y+13,w-2,h-15,'#5a3a30');for(let j=0;j<(h-16)/6;j++){R(X+1,Y+18+j*6,w-2,1,'#3a241e');for(const a of[3+j%2*3,w-8+j%2*3])R(X+a,Y+13+j*6,1,5,'#3a241e')}
  const u=m-7,top=-6,end=h-24;for(let i=-u;i<=u;i++){const v=i/u,k=.4+.75*Math.sqrt(Math.max(0,1-(v+.28)*(v+.28)/1.64)),d=Math.round(5*(1-Math.sqrt(1-v*v*.98)));R(X+m+i,Y+top+d,1,end-top,shade('#7a625a',k));for(const b of[8,28,48]){const y=Y+top+b+7-d;R(X+m+i,y,1,4,shade('#4a3a36',k*1.05));if((i+u)%7===3)R(X+m+i,y+1,1,1,shade('#c0a498',k))}}
  R(X+m-u-1,Y,1,h-22,I);R(X+m+u+1,Y,1,h-22,I);
  painted(K,X,Y-14,w,h+14,({ball,limb,line,dot,arc})=>{ball(m,14,12,8,'#8a4a34');ball(m,12,9,5.6,'#a85c40',{ink:0});ball(m,12,6,3.6,'#120d10',{flat:1});
   limb([[m+22,30,2.2],[m+22,40,2.2]],'#c09a4a');ball(m+22,27,4.6,3.2,'#b03028');dot(m+21,26,3,1,'#5a1814');
   const c=h-8;ball(m,c,u+1,20,'#4e403c');ball(m,c+1,u-4,16,'#63524c',{ink:0});for(let i=0;i<18;i++){const t=i*TAU/18;dot(m+Math.cos(t)*(u-2),c+Math.sin(t)*17.6,2,1,'#a89084')}
   dot(m-16,c-9,32,22,'#0d0b10');dot(m-15,c-8,30,20,'#352a28');dot(m-15,c-8,30,1,'#8a7a72');dot(m-12,c-5,24,14,'#1a0f0c');for(let i=0;i<8;i++){dot(m-11+i*3,c-1+i%3*2,2,9-i%3*2,'#e8642a');dot(m-11+i*3,c+4+i%2*2,2,4-i%2*2,'#ffc85a')}for(let i=0;i<4;i++)dot(m-10+i*6,c-5,2,14,'#241a18');dot(m+12,c,5,2,'#c9ccd2');
   for(const x of[m-26,m+26]){ball(x,c-3,6.4,5.6,'#c09a4a');ball(x,c-3,4.6,4,'#f0ead8',{ink:0,flat:1});line(x,c-3,x+(x<m?2:-2),c-6,'#c8302c')}});},
 /* boxes with their lids up: planks, a batten and nails on top, and a hand's width of the side below. The second one stands on another */
 crates({R},X,Y,w,h){const I='#0d0b10';R(X+3,Y+h-1,w-2,6,'#0006');for(let j=0;j<h/24;j++)for(let i=0;i<w/24;i++){const k=(i*2+j*3+X/24)%5,u=i===1?12:3,x=X+i*24,y=Y+j*24-u,q=['#94683c','#a07244','#8a6036','#9a7040','#94683c'][k],P=(a,b,l,t,c)=>R(x+a,y+b,l,t,c),s=23+u;
   P(0,-1,24,s+2,I);P(1,0,22,15,shade(q,1.1));for(let a=0;a<3;a++)P(1,4+a*4,22,1,shade(q,.7));P(1,0,3,15,shade(q,1.32));P(20,0,3,15,shade(q,1.2));P(1,0,22,1,shade(q,1.6));for(const a of[2,21])for(const b of[2,12])P(a,b,1,1,'#3a2614');
   if(k===1){P(5,2,14,11,I);P(6,3,12,9,'#2a1c12');for(let a=0;a<6;a++)P(6+a*2,4+a*3%5,3,1,'#d8b868');P(8,5,4,5,'#3f6a4a');P(9,6,1,1,'#a8d0b0');P(13,6,4,5,'#3f6a4a');P(14,7,1,1,'#a8d0b0')}else for(let a=0;a<9;a++)P(6+a*1.4|0,2+a*1.3|0,3,2,shade(q,1.32));
   for(let b=15;b<s;b+=12){const t=Math.min(12,s-b);P(1,b,22,t,shade(q,.62));P(1,b,22,1,I);P(1,b+(t>>1),22,1,shade(q,.4));for(const a of[2,21])P(a,b+2,1,1,'#1c120a');P(1,b+1,3,t-1,shade(q,.8));P(20,b+1,3,t-1,shade(q,.72));if(k===2)P(13,b+2,5,3,'#c8b890')}}},
 /* a tasting for four: glasses, a board of cheese, a candle, and bottles you look down on */
 taste(K,X,Y,w,h){const{R}=K,I='#0d0b10';R(X+4,Y+h-3,w-6,6,'#0006');for(const a of[13,w-23]){chairAt(R,X+a,Y-5,'n');chairAt(R,X+a,Y+h-12,'s')}
  painted(K,X,Y-4,w,h+2,({poly,ball,dot,line,limb})=>{const m=w/2;poly([[6,14],[12,9],[w-12,9],[w-6,14],[w-4,26],[w-6,36],[w-12,42],[12,42],[6,36],[4,26]],'#5a3420',{n:.2});poly([[6,11],[12,6],[w-12,6],[w-6,11],[w-4,21],[w-6,30],[w-12,36],[12,36],[6,30],[4,21]],'#94603a',{n:.35,ink:0});
   for(const b of[12,18,24,30])line(7,b,w-8,b,'#744628');line(12,7,w-13,7,'#c08a58');
   for(const[a,b,q]of[[18,13,'#2f5a3c'],[50,12,'#2f5a3c'],[45,24,'#5a2430']]){limb([[a,b+7,3.2],[a,b+1,3],[a,b-3,1.3]],q);dot(a-1,b-5,3,3,'#c9a04e');dot(a-2,b+3,5,4,'#e8dcc0')}
   for(const[a,b]of[[12,24],[27,12],[58,17],[56,30]]){ball(a,b,2.8,2.6,'#cfe0e8');ball(a,b,1.6,1.5,'#8a2430',{flat:1,ink:0})}ball(28,26,8,5,'#6b4226');poly([[24,23],[33,25],[25,29]],'#e8c04a');dot(28,25,1,1,'#a8802c');ball(m+2,11,2.4,2.2,'#e8e2cf');dot(m+1,6,2,4,'#ffc85a');dot(m+1,7,1,2,'#fff2c0')})},
 /* ----- the train ----- */
 /* two benches that face each other, with room for your knees. You see the near bench from behind */
 seats({R},X,Y,w,h,k){const c=k||['#8a2f38','#2f5f7a'][Y/TS/13&1],I='#0d0b10';R(X+1,Y+h-3,w-1,6,'#0006');R(X+1,Y+15,w-2,10,'#0005');
  for(let i=0;i<w/TS;i++){const x=X+i*TS,P=(a,b,l,t,q)=>R(x+a,Y+b,l,t,q);
   P(0,-7,24,24,I);P(1,-6,22,4,shade(c,1.25));P(1,-6,22,1,shade(c,1.7));P(1,-2,22,5,shade(c,.75));P(6,-5,12,7,'#e4dcc8');P(6,1,12,1,'#a89f8c');P(2,4,20,10,c);P(2,4,20,2,shade(c,1.3));P(11,6,2,7,shade(c,.8));P(1,14,22,2,shade(c,.5));
   P(0,23,24,24,I);P(2,24,20,9,c);P(2,24,20,1,shade(c,1.2));P(11,25,2,7,shade(c,.8));P(1,32,22,1,shade(c,.45));P(1,33,22,4,shade(c,1.25));P(1,33,22,1,shade(c,1.7));P(6,32,12,4,'#e4dcc8');P(1,37,22,9,shade(c,.62));P(3,39,18,5,shade(c,.52));P(1,45,22,1,'#3a2a20')}
  for(let i=0;i<=w/TS;i++){const a=X+Math.min(w-3,i*TS-(i?1:0));for(const b of[2,24]){R(a-(i?1:0),Y+b,4,11,I);R(a+(i?0:1),Y+b+1,2,9,'#a8744a')}}if((X+Y)/TS%3===0){R(X+5,Y+18,9,5,I);R(X+6,Y+19,7,3,'#d8d0b8')}},
 /* the dining car's kitchen: a range with pots on it, or a sink and a chopping board. Doors and handles on the near side */
 galley(K,X,Y,w,h){const{R}=K,I='#0d0b10',v=(Y/TS)%3===0?1:0,P=(a,b,l,t,q)=>R(X+a,Y+b,l,t,q);P(3,h-2,w-1,6,'#0006');P(0,-6,w,h+5,I);P(1,-5,w-2,h-11,'#a8b2b6');P(1,-5,w-2,2,'#e4eaec');P(1,-3,1,h-13,'#dfe6ea');P(1,h-16,w-2,14,'#6a757a');P(1,h-16,w-2,1,'#cfd6da');
  if(v){P(w/2,h-15,1,13,I);for(const a of[4,w/2+3])P(a,h-13,w/2-8,2,'#cfd6da')}else{P(4,h-12,w-8,9,I);P(5,h-11,w-10,7,'#2a2f36');P(9,h-9,w-18,3,'#7a3a1c');P(6,h-13,w-12,1,'#dfe6ea');for(let i=0;i<4;i++)P(7+i*10,h-16,3,2,I)}
  painted(K,X,Y-10,w,h,({ball,limb,dot,line,poly})=>{if(v){dot(4,9,20,18,'#0d0b10');dot(5,10,18,16,'#6a757a');dot(7,12,14,13,'#8a979c');ball(14,19,2,1.6,'#2a2f36',{flat:1});limb([[14,8,1.6],[14,14,1.4]],'#d8e0e4');dot(27,9,18,22,'#0d0b10');dot(28,10,16,20,'#a87444');dot(28,10,16,1,'#d09a64');ball(33,16,3,2.6,'#c8402c');ball(39,18,2.6,2.2,'#c8402c');line(31,25,38,25,'#dfe6ea',2);line(39,25,42,25,'#33261c',2)}
   else{dot(3,8,w-6,24,'#1c2026');for(const[a,b]of[[13,14],[34,14],[13,26],[34,26]]){ball(a,b,6,4.6,'#3a3f48');ball(a,b,3.6,2.6,'#ff7a2a',{flat:1,ink:0});ball(a,b,1.6,1.2,'#1c2026',{flat:1,ink:0})}
    ball(13,13,8,6.4,'#8a949c');ball(13,12,6.4,4.8,'#8a3a24',{ink:0});dot(10,11,2,1,'#d88a4a');dot(15,13,2,1,'#d88a4a');dot(3,12,3,3,'#3a3f48');limb([[37,26,1.4],[45,30,1.4]],'#33261c');ball(32,24,7,5.2,'#3a3f48');ball(32,24,5,3.4,'#22262c',{ink:0});ball(32,24,3,2,'#f4f0e2');dot(31,23,2,1,'#f0b83a')}})},
 /* a trackside hut: a tarred roof with a stovepipe, a hand's width of plank wall under the eave, a door and a lit window */
 hut(K,X,Y,w,h){const{R}=K,I='#0d0b10',P=(a,b,l,t,q)=>R(X+a,Y+b,l,t,q);P(3,h-2,w,7,'#0006');P(2,20,w-4,h-21,I);P(3,20,w-6,h-23,'#7a6446');for(let i=0;i<7;i++)P(5+i*6,20,1,h-23,'#54432e');P(6,24,12,h-26,I);P(7,25,10,h-28,'#4a3422');P(7,25,1,h-28,'#6b4a30');P(15,35,1,2,'#e0b850');P(23,27,18,12,I);P(24,28,16,10,'#ffdc94');P(31,28,2,10,'#5a4a34');P(24,33,16,1,'#5a4a34');P(22,39,20,2,'#a08a64');
  P(-1,-20,w+2,44,I);for(let j=0;j<21;j++)P(0,-19+j,w,1,shade('#6a3a30',1.02+(j%5===4?-.4:0)+j*.008));for(let j=0;j<20;j++)P(0,2+j,w,1,shade('#6a3a30',.8-(j%5===4?.3:0)-j*.006));for(let j=0;j<8;j++)for(let i=0;i<6;i++)P(3+i*9+(j%2)*4,-19+j*5,1,4,'#4a2620');P(0,0,w,3,'#94584a');P(0,2,w,1,'#3f201a');P(0,21,w,2,'#3f201a');P(0,-19,1,41,'#94584a');
  P(8,-15,13,9,'#7f4a3e');P(9,-14,9,3,'#8a5648');painted(K,X,Y-26,w,40,({ball})=>{ball(37,17,5,4,'#5a636c');ball(37,14,5,4,'#7a848e');ball(37,14,3,2.2,'#0f0d12',{flat:1,ink:0})})},
 /* two steel drums on end, one of them open */
 drums(K,X,Y){const{R}=K;underneath(R,X+13,Y+20,13,5);painted(K,X-2,Y-8,28,34,({poly,ball,dot,line})=>{for(const[x,y,q,o]of[[8,7,'#3f6a8a',0],[19,13,'#a8602c',1]]){poly([[x-6,y-1],[x+7,y-1],[x+7,y+13],[x+4,y+16],[x-3,y+16],[x-6,y+13]],q,{n:.4});for(const b of[4,9]){line(x-5,y+b,x-3,y+b+1,shade(q,.5));line(x-3,y+b+1,x+3,y+b+1,shade(q,.5));line(x+3,y+b+1,x+6,y+b,shade(q,.5));line(x-4,y+b+2,x+3,y+b+2,shade(q,1.3))}
   ball(x,y-1,6,4.2,shade(q,1.25));ball(x,y-1,4.6,3,o?'#15110f':shade(q,.95),{ink:0,flat:o});if(o)dot(x-2,y,4,1,'#4a5a6a');else{dot(x+1,y-3,2,2,'#1a1a20');dot(x-3,y,1,1,'#1a1a20')}dot(x-4,y+13,2,2,'#7a4428')}})},
 /* a signal box's levers in their iron frame. Most stand away from you, the pulled ones lean toward you */
 levers(K,X,Y,w,h){const{R}=K,I='#0d0b10';R(X+3,Y+h-2,w-2,6,'#0006');R(X,Y+4,w,h-5,I);R(X+1,Y+5,w-2,h-17,'#4a5058');R(X+1,Y+5,w-2,1,'#8a929a');R(X+1,Y+h-12,w-2,10,'#30353c');R(X+1,Y+h-12,w-2,1,'#6a727a');for(let i=0;i<8;i++){const a=X+3+i*8.6|0;R(a,Y+8,5,25,I);R(a+1,Y+9,1,23,'#6a727a');R(a,Y+h-10,6,6,'#c09a4a');R(a+1,Y+h-9,4,4,'#f0e2b0');R(a+2,Y+h-8,1,2,'#4a3a1c')}
  painted(K,X,Y-14,w,h+14,({limb,ball,dot})=>{for(let i=0;i<8;i++){const x=5+(i*8.6|0),q=['#c8302c','#2f5f9c','#d8a82e','#c8302c'][i%4],p=i===2||i===5,a=p?34:22,b=p?45:4,t=(b-a)/Math.abs(b-a);limb([[x,a,2.2],[x,b,1.6]],'#b4bcc4');limb([[x,b-t*12,2],[x,b-t*5,2]],q);ball(x,b,2.2,2.6,'#dfe4e8');dot(x-1,a-1,3,3,'#22262c')}})},
 /* ----- the tower ----- */
 /* a sofa: the top of its back, rounded arms, soft seats and a cushion somebody left askew */
 sofa(K,X,Y,w,h){const{R}=K,n=Math.round(w/24),q='#4a6f8c';R(X+2,Y+h-3,w-2,6,'#0006');painted(K,X,Y-8,w,h+8,({limb,poly,dot,line})=>{dot(2,14,w-4,15,'#22303e');dot(3,29,4,2,'#3a2a1e');dot(w-7,29,4,2,'#3a2a1e');limb([[4.5,5.5,4],[w-5.5,5.5,4]],'#46688a',{n:.2});dot(5,9,w-10,5,'#2f4a62');
   for(let i=0;i<n;i++){const l=(w-14)/n,a=7+i*l;poly([[a+1,12],[a+l-1,12],[a+l,14],[a+l,23],[a+l-1,25],[a+1,25],[a,23],[a,14]],q,{n:.2});line(a+3,13,a+l-4,13,'#7fa2bc');dot(a+l/2,17,2,1,'#35536c')}
   dot(7,25,w-14,4,'#34506a');for(const a of[4,w-5])limb([[a,9,3.6],[a,25,3.6]],'#46688a',{n:.2});poly([[w-21,9],[w-12,12],[w-14,21],[w-23,18]],'#c8963c',{n:.2})})},
 /* a cooling unit from above: two fans under their guards, and the fins along the near side */
 cooler(K,X,Y,w,h){const{R}=K,I='#0d0b10';R(X+3,Y+h-2,w,7,'#0007');R(X,Y-10,w,h+10,I);R(X+1,Y-9,w-2,h-5,'#8a9298');R(X+1,Y-9,w-2,1,'#d0d6da');R(X+1,Y-9,1,h-5,'#b4bcc2');R(X+w-2,Y-9,1,h-5,'#666e76');R(X+w/2,Y-9,1,h-5,'#666e76');
  for(const a of[3,w/2-4,w/2+3,w-5])for(const b of[-7,h-18])R(X+a,Y+b,2,2,'#5a626a');
  painted(K,X,Y-12,w,h,({ball,limb,arc,line})=>{for(const c of[w/4+.5,w*3/4]){const m=20;ball(c,m,15,14,'#6a727a');ball(c,m,13,12,'#14171c',{ink:0,flat:1});for(let i=0;i<5;i++){const u=i*TAU/5+c;limb([[c+Math.cos(u)*3,m+Math.sin(u)*3,1.6],[c+Math.cos(u+.35)*10,m+Math.sin(u+.35)*9,2.8]],'#4a525c')}for(const r of[5,9])arc(c,m,r,r*.92,0,TAU,'#8a949c');for(let i=0;i<4;i++){const u=i*PI/4;line(c-Math.cos(u)*12,m-Math.sin(u)*11,c+Math.cos(u)*12,m+Math.sin(u)*11,'#7a848c')}ball(c,m,3,2.8,'#a8b0b8')}});
  R(X+1,Y+h-14,w-2,13,'#5a626a');R(X+1,Y+h-14,w-2,1,'#aab2b8');for(let i=0;i<w/4-6;i++)R(X+4+i*4,Y+h-11,2,8,'#30363e');R(X+w-19,Y+h-12,15,10,I);R(X+w-18,Y+h-11,13,8,'#7a828a');R(X+w-16,Y+h-9,4,4,'#e0b83a');R(X+w-8,Y+h-9,1,4,'#22262c')},
 /* a row of desks. In one row the staff sit with their backs to you, in the next they face you, and you see the backs of their screens */
 cube({R},X,Y,w,h){const I='#0d0b10',turned=!(((X/TS>>2)+(Y/TS>>2))%2);R(X+2,Y+h-3,w,6,'#0006');if(turned)for(let i=0;i<w/24;i++)chairAt(R,X+i*24+7,Y-10,'n','#3f4856');
  R(X,Y-3,w,h+2,I);R(X+1,Y-2,w-2,turned?17:14,'#9aa0a7');R(X+1,Y-2,w-2,1,'#c4cad0');R(X+1,Y+(turned?15:12),w-2,turned?7:10,'#565c66');if(turned)R(X+1,Y+15,w-2,1,'#747b86');
  for(let i=0;i<w/24;i++){const a=X+i*24,on=(X/TS+i)%3===0;if(i)R(a,Y-2,1,turned?17:14,'#747b86');
   if(turned){R(a+5,Y+1,14,12,I);R(a+6,Y+2,12,8,'#3a3f48');R(a+6,Y+2,12,1,'#5c6470');R(a+10,Y+10,4,3,'#2a2e36');R(a+7,Y-1,10,2,'#2f343c');R(a+20,Y+4,3,5,'#e8e4d4')}
   else{R(a+5,Y-9,14,12,I);R(a+6,Y-8,12,9,on?'#5fb0c4':'#1c2a34');if(on){R(a+7,Y-6,8,1,'#c8f0f4');R(a+7,Y-4,5,1,'#c8f0f4')}else R(a+7,Y-7,4,1,'#3a5260');R(a+10,Y+2,4,2,'#2a2e36');R(a+6,Y+5,12,4,I);R(a+7,Y+6,10,2,'#d8d4c8');R(a+20,Y+5,2,3,'#d8d4c8');R(a+1,Y+2,4,6,'#e8e4d4');R(a+1,Y+4,3,1,'#9aa0a7');chairAt(R,a+7,Y+12,'s','#3f4856')}}},
 /* cabinets side by side, taller than you: fans and a cable tray on top, doors and lights along both aisles */
 servers({R},X,Y,w,h){const I='#0d0b10',P=(a,b,l,t,q)=>R(X+a,Y+b,l,t,q),n=Math.round((h-4)/23);P(3,h-2,w,5,'#0006');P(0,-13,w,h+13,I);
  for(let j=0;j<n;j++){const y=-12+j*23,t=j===n-1?h-5-j*23:22;P(1,y,w-2,t,'#343a45');P(1,y,w-2,1,'#5a6270');
   for(const s of[0,1]){const x=s?w-6:1;P(x,y,5,t,'#1a1d24');P(s?w-6:5,y,1,t,'#4a5160');for(let i=0;i<(t-4)/4;i++){const c=['#5dff8a','#ffb14a','#5dc8ff','#2a3038','#5dff8a'][(i*5+j*3+s*2+X/24)%5|0];P(x+(s?2:1),y+2+i*4,2,2,c)}}
   for(const a of[9,w-20]){P(a,y+4,11,11,I);P(a+1,y+5,9,9,'#22262e');P(a+4,y+5,3,9,'#4a5160');P(a+1,y+8,9,3,'#4a5160');P(a+4,y+8,3,3,'#8a92a0')}}
  P(w/2-2,-12,5,h-6,'#15171c');P(w/2-1,-12,1,h-6,'#c8902c');P(w/2+1,-12,1,h-6,'#3f7a9c');
  P(1,h-17,w-2,15,'#22262e');P(1,h-17,w-2,1,'#5a6270');P(w/2-1,h-16,2,14,I);for(const a of[4,w/2+3])for(let j=0;j<3;j++){P(a,h-14+j*4,w/2-8,3,'#12141a');for(let i=0;i<3;i++)P(a+2+i*4,h-13+j*4,2,1,['#5dff8a','#ffb14a','#5dc8ff'][(i+j+a)%3|0])}},
 plant2(K,X,Y){const{R}=K;underneath(R,X+12,Y+23,11,5);painted(K,X-6,Y-15,36,44,({limb,ball,dot,line})=>{limb([[18,32,7.4],[18,38,5.6]],'#c8c0b0');ball(18,31,8.4,4.6,'#e4ddce');ball(18,31,6.6,3.2,'#3a2a1e',{ink:0});
  for(const[a,b,c,d,r]of[[18,18,9,6,2.6],[18,18,27,7,2.6],[11,24,3,21,2.4],[25,24,33,22,2.4],[12,27,5,31,2],[24,27,31,32,2],[18,16,18,4,2.8],[14,22,8,14,2.4],[22,22,29,14,2.4]]){limb([[18,30,1.2],[a,b,r],[c,d,.8]],(a+c)%3?'#4a8a4e':'#3a7040');line(18,29,a,b,'#6fae6a')}})},
 /* ----- the labs ----- */
 /* hospital beds at their real length, with straps. What is left of the space holds a cabinet at the foot */
 beds({R},X,Y,w,h){const I='#0d0b10';for(let i=0;i<w/24;i++){const x=X+i*24,P=(a,b,l,t,q)=>R(x+a,Y+b,l,t,q),c=i?'#8fb4ac':'#9ab0c0';P(3,43,20,6,'#0005');P(1,-8,22,55,I);P(2,-7,20,4,'#8a9a9c');P(2,-7,20,1,'#dfe8e8');P(3,-3,18,45,'#eef4f2');
   P(5,-1,14,10,'#b4c0c0');P(6,-1,12,9,'#fff');P(9,2,6,3,'#e2e9e8');if(i){P(3,18,18,24,c);P(3,12,10,8,c);P(13,15,8,4,'#dbe6e4');P(3,18,1,22,shade(c,.7));P(9,24,1,16,shade(c,.8))}else{P(3,12,18,30,c);P(3,12,18,4,'#f6faf8');P(3,16,18,1,shade(c,.7));P(15,20,1,20,shade(c,.8))}
   for(const b of[21,33]){P(2,b,20,3,'#6b4630');P(2,b,20,1,'#94664a');P(10,b,4,3,'#d8d0b8')}for(const s of[1,21]){P(s,4,2,16,'#5a686a');P(s,4,2,1,'#c8d4d4')}P(2,42,20,4,'#7f9292');P(2,42,20,1,'#c4d0d0');
   P(4,66,19,6,'#0005');P(2,49,20,21,I);P(3,50,18,12,'#c4d0d0');P(3,50,18,1,'#eef4f2');P(3,63,18,6,'#7f9292');P(10,65,4,1,'#2c3638');if(i){P(6,52,11,7,I);P(7,53,9,5,'#e8ecea');P(9,54,3,2,'#6a2220')}else{P(5,52,13,8,'#a8bcb8');P(5,52,13,2,'#dbe6e4');P(5,56,13,1,'#7f9292')}}},
 /* a padded table in three parts on a column, with its foot under it */
 optable({R},X,Y,w,h){const I='#0d0b10',P=(a,b,l,t,q)=>R(X+a,Y+b,l,t,q),m=w/2;P(6,h-4,w-10,7,'#0005');P(m-19,12,38,12,I);P(m-18,16,36,6,'#5a686a');P(m-18,16,36,1,'#8a9a9c');P(m-9,10,18,10,I);P(m-8,10,16,9,'#3f4b4e');P(m-6,10,3,9,'#6a787a');
  P(0,-6,w,19,I);P(1,-5,w-2,13,'#8fa09f');P(1,8,w-2,4,'#4a5658');P(1,8,w-2,1,'#b4c2c2');for(const[a,l]of[[2,16],[19,30],[50,w-52]]){P(a,-4,l,11,'#2f5f5c');P(a,-4,l,2,'#5a918c');P(a,5,l,2,'#1f4442')}P(4,-2,11,7,'#e8ecea');P(5,-2,9,1,'#fff');
  for(const a of[23,54]){P(a,-6,4,18,'#6b4630');P(a+1,-1,2,4,'#d8d0b8')}if(CFG.blood){P(32,-1,12,4,'#6a2220');P(36,3,5,3,'#6a2220');P(39,8,2,3,'#5a1a18')}}
});
/* a barrel that lies in a niche of the cellar wall and sticks out of it: its round back above, then the front with its hoop, the sunken lid and a tap that drips */
PIN.cask=(K,X,Y)=>{const{R,tx,ty}=K,I='#0d0b10',k=pickAt(tx,ty,3);painted(K,X-1,Y-11,28,32,({ball,line,dot,arc})=>{ball(13,12,12,11.6,'#15100e',{flat:1,ink:0});
 ball(13,12,10.4,10,'#6f4a2c',{n:.3});for(const a of[-7,-4,0,4,7])line(13+a,4+Math.abs(a)*.6,13+a,12,'#4a2f1c');arc(13,14,10.2,10,3.3,6.1,'#6a6a74');arc(13,15,10.2,10,3.3,6.1,'#3a3a42');
 ball(13,18,10.6,10.4,'#7e5636',{n:.2});arc(13,18,9.8,9.6,0,6.3,'#565660');arc(13,18,9.8,9.6,3.5,5.2,'#a8a8b4');ball(13,18,8,7.8,'#3a2416',{ink:0,flat:1});ball(13,18.6,7.6,7.2,'#a06c44',{ink:0,n:.4});for(const a of[-4,-1,3,6])line(13+a,12+Math.abs(a)*.5,13+a,24-Math.abs(a)*.4,'#6f482a');line(7,15,18,15,'#6f482a');line(7,16,18,16,'#b98256');
 if(k===1){dot(9,18,3,1,'#e8e2cf');dot(10,17,1,4,'#e8e2cf')}if(k===2)dot(15,18,4,3,'#2a1a10');
 dot(11,20,5,5,I);dot(12,21,3,3,'#e0b850');dot(12,21,2,1,'#fff0b0');dot(11,18,5,2,I);dot(12,18,3,1,'#c9a04e');dot(12,24,3,4,I);dot(13,24,1,3,'#a8802f')});
 /* two wedges hold it, and one in three has dripped for years */
 for(const a of[2,18]){R(X+a,Y+15,6,4,I);R(X+a+1,Y+16,4,2,'#8a5a38');R(X+a+1,Y+16,4,1,'#b98256')}if(k===0){R(X+12,Y+17,1,2,'#c8304a');R(X+11,Y+19,3,2,'#5a1626')}};
