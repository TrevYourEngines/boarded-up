/* ===== 5j2. The things you search in Daybreak =====
   Seen like all furniture, from the south at a slant: the top, then the front, which faces you because it is where you stand to open it.
   Each is one tile wide, its back against the wall and its front at y 36. One picture for shut and one for searched, drawn once.
   HOLDS lists them: how high the light sits, and paint(o) with o true once it is empty */
const CANINK='#0d0b10';
/* a flat steel or wooden front: lit from the left, a bright upper edge and a dark lower one */
const panel=(R,x,y,w,h,c)=>{R(x,y,w,h,c);R(x,y,w>>1,h,shade(c,1.08));R(x+w-2,y,2,h,shade(c,.8));R(x,y+h-1,w,1,shade(c,.58));R(x,y,1,h,shade(c,1.3));R(x,y,w,1,shade(c,1.42))};
/* the body: outline, top with its lit back and front edge, and a front to paint on. t: top y, d: how deep the top looks */
const carcass=(R,t,d,c,foot=0,x=0,w=24)=>{R(x,t,w,36-t-foot,CANINK);R(x+1,t+1,w-2,d,shade(c,1.3));R(x+1,t+1,w-2,1,shade(c,1.05));R(x+1,t+1,1,d,shade(c,1.5));R(x+w-3,t+2,2,d-1,shade(c,1.12));R(x+1,t+d,w-2,1,shade(c,1.75));R(x+1,t+d+1,w-2,34-t-d-foot,shade(c,.72))};
/* a door that stands open toward you, seen from its edge: each step away from the hinge is a step nearer, so a little lower. s: -1 opens to the left, 1 to the right */
const leaf=(R,x,y,h,s,c,n=7)=>{for(let i=0;i<=n;i++){const a=x+s*i,b=y+(i*.75|0);R(a,b-1,1,h+2,CANINK);if(i<n)R(a,b,1,h,i===0?shade(c,.6):shade(c,1.02-i*.04)),R(a,b,1,1,shade(c,1.5))}};
/* the dark inside, with light falling on its floor and its left side in shadow */
const hollow=(R,x,y,w,h,c)=>{R(x,y,w,h,CANINK);R(x+1,y+1,w-2,h-2,shade(c,.3));R(x+1,y+1,w-2,3,shade(c,.16));R(x+1,y+1,2,h-2,shade(c,.2));R(x+w-3,y+3,2,h-4,shade(c,.42));R(x+2,y+h-3,w-4,2,shade(c,.55))};
/* a shelf: its top catches the light, its edge throws a shadow */
const ledge=(R,x,y,w,c)=>{R(x,y-2,w,2,shade(c,.62));R(x,y,w,1,shade(c,1.15));R(x,y+1,w,1,'#0008')};
const jar=(R,x,y,c)=>{R(x,y,4,5,CANINK);R(x+1,y+1,2,3,c);R(x+1,y+1,1,1,shade(c,1.8))};
/* a drawer pulled out toward you: you look down into it, and its front hangs lower */
const drawer=(R,x,y,w,out,h,c,fill)=>{R(x-1,y,w+2,out+h+1,CANINK);R(x,y,w,out,shade(c,.3));R(x,y,1,out,shade(c,1.1));R(x+w-1,y,1,out,shade(c,.7));fill&&fill(x+1,y+1);panel(R,x,y+out,w,h,c);R(x,y+out+h+1,w,2,'#0007')};
/* a chest with a lid. Open, the lid leans back on the wall and shows its inside */
const chest=(R,o,c,iron,mark)=>{const T=o?8:10;
 if(o){R(0,2,24,14,CANINK);panel(R,1,3,22,9,shade(c,.62));for(const a of[5,17])R(a,3,2,9,shade(iron,.7));R(1,12,22,1,shade(c,.4));hollow(R,0,12,24,11,c);for(let i=0;i<7;i++)R(4+i*5%15,18+i*3%3,3,1,i&1?'#b89a58':'#8a7038')}
 else{R(0,T,24,14,CANINK);R(1,T+1,22,11,shade(c,1.22));R(1,T+1,22,1,shade(c,1.02));for(const b of[4,8])R(1,T+b,22,1,shade(c,.8)),R(1,T+b+1,22,1,shade(c,1.38));R(1,T+1,1,11,shade(c,1.5));R(21,T+1,2,11,shade(c,1.02));R(1,T+12,22,1,shade(c,1.7))}
 R(0,22,24,14,CANINK);panel(R,1,23,22,11,shade(c,.86));R(1,28,22,1,shade(c,.5));R(1,29,22,1,shade(c,1.02));if(!o)R(1,23,22,2,'#0007');
 for(const a of[4,17]){if(!o)R(a,T+1,3,12,iron),R(a,T+1,1,12,shade(iron,1.6)),R(a,T+12,3,1,shade(iron,2));R(a,23,3,11,shade(iron,.8));R(a,23,1,11,shade(iron,1.3));R(a+1,25,1,1,'#d8dcde');R(a+1,31,1,1,'#d8dcde')}
 for(const a of[0,22])R(a,25,2,5,'#c9b07a'),R(a,29,2,1,'#7a6438');
 if(mark)for(const[a,b]of[[8,26],[10,26],[12,26],[14,26],[8,31],[11,31],[13,31]])R(a,b,1,2,mark);
 if(!o){R(10,21,5,7,CANINK);R(11,22,3,5,'#c9a04e');R(11,22,3,1,'#f0d488');R(12,24,1,2,'#3a2c14')}};
const lockerIn=c=>(R,o)=>{carcass(R,-3,8,c);R(4,-1,14,4,shade(c,1.18));R(5,3,14,1,shade(c,1.05));
 const door=(x,k)=>{panel(R,x,7,10,26,c);for(let i=0;i<3;i++)R(x+2,10+i*2,6,1,shade(c,.45)),R(x+2,11+i*2,6,1,shade(c,1.35));R(x+3,17,4,3,'#d8d2bc');R(x+4+k,18,1,1,'#3a3a34');R(x+7,21,2,6,CANINK);R(x+7,21,1,5,'#e4e8ea');R(x+2,28,5,1,shade(c,.75));R(x+2,29,3,1,shade(c,1.2))};
 door(13,1);R(12,6,1,28,CANINK);if(o){hollow(R,1,6,11,28,c);ledge(R,2,13,9,c);R(3,9,5,2,'#a8402c');R(3,9,5,1,'#d06a50');R(6,15,1,2,'#c9ccd2');R(4,17,5,10,'#3a4630');R(4,17,1,10,'#566a48');R(5,27,3,2,'#2a3422');leaf(R,0,7,26,-1,shade(c,.86))}else door(1,0);
 R(1,33,22,2,shade(c,.42))};
const HOLDS={
 /* an enamel fridge with a small freezer door, rust at the bottom, and a cloth on its top */
 fridge:{up:37,paint(R,o){const c='#b0b7af';carcass(R,-4,9,c);R(3,-2,9,5,'#8a4038');R(3,-2,9,1,'#b0605a');R(5,-2,1,5,'#d8b0a0');R(9,-2,1,5,'#d8b0a0');R(3,3,9,1,'#0004');
  panel(R,1,6,22,8,c);R(4,9,2,4,'#6a7472');R(3,8,2,4,'#f8fcfa');R(1,14,22,1,CANINK);
  if(o){hollow(R,1,15,22,18,'#a8b8bc');for(const y of[21,27])ledge(R,3,y,18,'#8fa4a8');jar(R,15,16,'#7a9a4a');R(5,24,6,2,'#d8d0b8');R(6,31,4,1,'#c8b070');leaf(R,0,15,18,-1,'#d8dcd4');R(-5,22,4,1,'#8a9490');R(-5,28,4,1,'#8a9490');R(-4,19,2,3,'#c8a03a')}
  else{panel(R,1,15,22,18,c);R(4,17,2,8,'#6a7472');R(3,16,2,8,'#f8fcfa');R(12,18,6,6,'#7a8480');R(11,17,6,6,'#f0dc9a');R(12,19,4,1,'#8a7a4a');R(12,21,3,1,'#8a7a4a');R(13,16,2,2,'#c8402c');R(18,29,3,1,'#9a6a40');R(20,30,2,3,'#8a5630')}
  R(1,33,22,2,'#3a4240');for(let i=0;i<7;i++)R(3+i*3,33,1,1,'#7a8480')}},
 /* a kitchen cupboard: a plank top that sticks out, paneled doors with brass knobs, short feet */
 cupboard:{up:33,paint(R,o){const c='#8a5a34';R(1,33,4,3,CANINK);R(19,33,4,3,CANINK);R(2,33,2,2,'#5f3c22');R(20,33,2,2,'#5f3c22');R(5,33,14,2,'#0008');carcass(R,2,9,c,2);R(-1,1,26,12,CANINK);R(0,2,24,9,shade(c,1.25));for(const b of[4,7])R(0,2+b,24,1,shade(c,.95));R(0,2,24,1,shade(c,1));R(0,2,1,9,shade(c,1.5));R(0,10,24,1,shade(c,1.75));R(0,11,24,1,shade(c,.75));
  /* a pan and a bowl on top */
  R(3,3,8,6,CANINK);R(4,3,6,5,'#4a525a');R(5,4,4,3,'#23282e');R(11,5,4,2,CANINK);R(16,4,6,5,CANINK);R(17,4,4,4,'#d8d0bc');R(18,5,2,2,'#8a8270');
  if(o){hollow(R,1,13,22,20,c);ledge(R,3,22,18,c);jar(R,5,16,'#a8402c');R(13,19,5,2,'#8fa0b0');R(13,19,1,2,'#d8e0e8');R(7,29,5,2,'#d8c8a0');leaf(R,0,13,19,-1,c,5);leaf(R,23,13,19,1,shade(c,.8),5)}
  else{for(const a of[1,12]){panel(R,a,13,11,20,c);R(a+2,16,7,14,shade(c,.6));R(a+3,17,6,13,shade(c,1.3));R(a+3,17,5,12,shade(c,1.02));R(a===1?a:a+10,16,1,2,'#c9a04e');R(a===1?a:a+10,28,1,2,'#c9a04e')}R(12,13,1,20,CANINK);for(const a of[9,14])R(a,22,2,3,'#3a2414'),R(a,21,2,2,'#f0c868'),R(a,22,2,1,'#b08030')}}},
 /* a mechanic's chest on wheels: a rubber mat and a wrench on top, five drawers with steel pulls */
 tools:{up:27,paint(R,o){const c='#a03428';for(const a of[2,17])R(a,32,5,5,CANINK),R(a+1,33,3,3,'#4a4e56'),R(a+2,34,1,1,'#aab2ba');R(7,32,10,3,'#0008');carcass(R,5,8,c,3);R(3,6,18,7,CANINK);R(4,7,16,5,'#2c3036');R(4,7,16,1,'#1c1f24');
  R(6,9,9,2,'#c9d2da');R(5,8,2,4,'#c9d2da');R(6,9,1,2,'#2c3036');R(6,10,9,1,'#7a848e');R(16,8,3,3,'#d8a82e');R(16,10,3,1,'#8a6414');R(24,18,2,8,CANINK);R(24,19,1,6,'#c9d2da');
  const D=(y,h)=>{panel(R,1,y,22,h,c);R(6,y+1,12,1,'#d4dade');R(6,y+2,12,1,'#5a1610')};for(const y of[14,19,24,29]){D(y,4);if(y>14)R(1,y-1,22,1,CANINK)}
  if(o){drawer(R,1,18,22,6,4,c,(x,y)=>{R(x+2,y+1,7,1,'#8a949e');R(x+12,y,2,3,'#5f6a74');R(x+15,y+2,4,1,'#c9a04e')});R(6,25,12,1,'#d4dade');R(6,26,12,1,'#5a1610')}}},
 locker:{up:36,paint:lockerIn('#5f7c80')},
 /* the train's: railway blue */
 porter:{up:36,paint:lockerIn('#46608a')},
 /* the woods: a camper's wooden chest, and the steel box a campground has so that bears stay out of the food */
 camp:{up:23,paint:(R,o)=>chest(R,o,'#8f6a42','#4a4e54')},
 bearbox:{up:30,paint(R,o){const c='#6a7048';for(const a of[2,19])R(a,30,3,6,CANINK),R(a+1,31,1,4,'#6a7278');R(5,31,14,3,'#0007');carcass(R,3,10,c,5);R(2,5,8,3,shade(c,1.42));for(const[a,b]of[[14,6],[17,9],[6,10]])R(a,b,3,1,'#8a7a40');
  if(o){hollow(R,1,14,22,16,c);R(4,27,6,2,'#8a8f98');R(4,27,6,1,'#c9ccd2');R(14,25,4,4,'#a8402c');R(14,25,4,1,'#d86a50');leaf(R,0,14,15,-1,c,6);leaf(R,23,14,15,1,shade(c,.82),6)}
  else{panel(R,1,14,11,16,c);panel(R,12,14,11,16,c);R(12,14,1,16,CANINK);R(3,17,7,6,'#e0b83a');R(4,18,5,4,'#2a2416');R(5,18,1,1,'#e0b83a');R(7,18,1,1,'#e0b83a');R(9,24,7,4,CANINK);R(10,25,5,2,'#b4bcc4');R(10,25,5,1,'#eef2f4');for(const a of[1,22])for(const b of[16,26])R(a,b,1,2,'#2c301e')}}},
 /* the train: an army crate with rope handles and stenciled letters */
 army:{up:23,paint:(R,o)=>chest(R,o,'#5f6a3c','#3a4028','#d8d2a8')},
 /* the tower: a filing cabinet with a paper tray on top */
 files:{up:34,paint(R,o){const c='#9aa09c';carcass(R,-1,9,c);R(3,1,12,6,CANINK);R(4,1,10,5,'#e8e4d4');R(5,2,7,1,'#8a8f98');R(5,4,5,1,'#8a8f98');R(15,3,5,4,'#3a3f48');R(15,3,5,1,'#6a727a');
  for(const y of[10,18,26]){panel(R,1,y,22,7,c);R(1,y+7,22,1,CANINK);R(5,y+1,8,3,'#5a605e');R(6,y+2,6,1,'#f4f0e0');R(9,y+5,7,1,'#3a403e');R(9,y+4,7,1,'#f4f8f8')}R(18,11,2,2,'#c9a04e');
  if(o){drawer(R,1,11,22,8,7,c,(x,y)=>{for(let i=0;i<4;i++)R(x+1+i%2,y+i*2,17,1,['#c8a868','#e0c484','#a8884c','#d8b870'][i]),R(x+3+i*4,y+i*2-1,4,1,'#f4ecd0')});R(5,21,8,3,'#5a605e');R(6,22,6,1,'#f4f0e0');R(9,24,7,1,'#f4f8f8')}
  R(1,34,22,1,'#4a504e')}}};
/* food is in a fridge or a cupboard wherever it is. The rest is in what people keep there */
const HOLDSIN={hotel:['fridge','cupboard'],woods:['camp','bearbox'],train:['army','porter'],tower:['files','locker']};
const holdOf=q=>{const T=S.camp&&S.camp.trip;return(q.k==='food'?HOLDSIN.hotel:T&&HOLDSIN[T.k]||['tools','locker'])[q.v&1]};
const CANPIC={},canPic=(k,o)=>CANPIC[k+o]||(CANPIC[k+o]=(()=>{const c=mkc(48,56),q=c.getContext('2d'),R=(x,y,w,h,f)=>{q.fillStyle=f;q.fillRect(x+10,y+10,w,h)},H=HOLDS[k],t=36-H.up;
 /* the shadow falls to the right, on the wall and then on the floor, and is darkest where it stands */
 for(let i=0;i<5;i++)R(24+i,t+4+i*2,1,33-t-i*2,i<3?'#0005':'#0003');R(0,35,27,3,'#0007');R(1,38,24,1,'#0004');
 H.paint(R,!!o);return c})());
function drawCan(q,ox,oy){g.drawImage(canPic(holdOf(q),q.n<=0?1:0),q.x-22-ox|0,q.y-48-oy|0)}
/* where its light is, above the spot it stands on */
const canLamp=q=>q.v===9?14:HOLDS[holdOf(q)].up+1;
