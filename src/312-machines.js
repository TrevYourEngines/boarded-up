/* ===== 5j3. Machines, benches and floor jobs =====
   Drawn like the containers in 309: the top, then the front that faces you, standing on the floor in front of its wall.
   standPic() keeps one picture for each look. Its front stands at y 36, and x 0 is its left side. What turns, blinks or swings is drawn over it, each frame */
const GEAR={};
function standPic(key,w,t,paint){
 return GEAR[key]||(GEAR[key]=(()=>{const c=mkc(w+26,74),q=c.getContext('2d'),R=(x,y,a,b,f)=>{q.fillStyle=f;q.fillRect(x+12,y+30,a,b)};
  for(let i=0;i<5;i++)R(w+i,t+4+i*2,1,33-t-i*2,i<3?'#0005':'#0003');R(0,35,w+3,3,'#0007');R(1,38,w,1,'#0004');paint(R);return c})());
}
const putGear=(c,x,y)=>g.drawImage(c,x-12,y-30);
const offView=(x,y)=>x<-50||x>VW+50||y<-20||y>VH+70;
/* a ball or a knob, lit from the top left */
const knob=(R,x,y,c,s=4)=>{R(x,y-1,s,s+2,CANINK);R(x-1,y,s+2,s,CANINK);R(x,y,s,s,c);R(x,y,s-1,1,shade(c,1.4));R(x,y,1,s-1,shade(c,1.3));R(x+s-1,y+1,1,s-1,shade(c,.65));R(x+1,y+s-1,s-1,1,shade(c,.65));R(x+1,y+1,1,1,'#fff')};
/* glass over something: a dark edge above and at the left, two streaks of light */
const pane=(R,x,y,w,h,a='#ffffff30')=>{R(x,y,w,1,'#0008');R(x,y,1,h,'#0006');for(let i=0;i<Math.min(h-2,w-5);i++){const b=y+h-2-i,p=x+2+i*.6|0;R(p,b,2,1,a);if(p+5<x+w)R(p+4,b,1,1,a)}};
const bottle=(R,x,y,c)=>{R(x,y,3,7,shade(c,.6));R(x,y,2,7,c);R(x,y,1,5,shade(c,1.6));R(x+1,y-2,1,2,'#d8d8c8');R(x,y+3,3,2,'#efe8d0');R(x,y+7,3,1,'#0007')};
/* a slot things drop into, with a flap */
const chute=(R,x,y,w,h=5)=>{R(x,y,w,h,CANINK);R(x+1,y+1,w-2,h-2,'#23272e');R(x+1,y+1,w-2,1,'#0a0b0e');R(x+1,y+h-2,w-2,1,'#5a626c');R(x,y+h,w,1,'#ffffff30')};
/* ----- the healing machine ----- */
const healPic=()=>standPic('heal',26,-9,R=>{const c='#b4bfc2';carcass(R,-9,8,c,0,0,26);R(4,-6,11,4,shade(c,1.15));for(let i=0;i<4;i++)R(5+i*3,-5,1,2,'#7a8488');
 /* the lit sign stands out from the case */
 R(1,0,24,13,CANINK);panel(R,2,1,22,11,'#b02a30');R(2,12,22,1,'#0008');R(10,2,6,9,'#8a1c22');R(11,2,4,9,'#fff');R(8,5,10,3,'#fff');R(8,8,3,1,'#8a1c22');R(15,8,3,1,'#8a1c22');R(14,2,1,9,'#d0d8da');
 panel(R,1,14,24,19,c);R(2,15,15,14,CANINK);R(3,16,13,12,'#102a32');R(3,16,13,3,'#1f4a54');
 for(let j=0;j<2;j++){for(let i=0;i<3;i++){const q=['#e8e2cf','#5fcf8a','#e0685a'][(i+j)%3];R(4+i*4,18+j*6,3,3,q);R(4+i*4,18+j*6,3,1,shade(q,1.35));R(6+i*4,19+j*6,1,2,shade(q,.65));if(q==='#e8e2cf')R(5+i*4,19+j*6,1,1,'#c8302c')}R(3,21+j*6,13,1,'#8fb0b6')}pane(R,3,16,13,12);
 R(18,20,6,8,CANINK);R(19,21,4,6,'#4a5258');for(let i=0;i<6;i++)R(19+i%2*2,21+(i>>1)*2,1,1,'#d8dee2');R(19,29,4,1,CANINK);R(20,29,2,1,'#e0b850');chute(R,3,30,13,4);R(1,34,24,1,'#3a4246')});
function drawMachine(ox,oy){
 const m=S.mach;if(!m)return;const X=m.x-13-ox|0,Y=m.y-39-oy|0;if(offView(X,Y))return;putGear(healPic(),X,Y);
 const on=(S.t*2|0)&1;g.fillStyle=CANINK;g.fillRect(X+18,Y+15,6,4);g.fillStyle=on?'#7dffa0':'#3f8a5a';g.fillRect(X+19,Y+16,4,2);if(on){g.fillStyle='#dfffe8';g.fillRect(X+19,Y+16,2,1)}
}
/* ----- the armor locker: open, with a vest on its hook until you wear one ----- */
const armorPic=full=>standPic('armor'+full,22,-7,R=>{const c='#4a6078';carcass(R,-7,7,c,0,0,22);panel(R,1,1,20,33,c);hollow(R,2,2,18,25,c);R(10,3,2,2,'#c9ccd2');
 if(full){const b='#7fb0dc';R(5,5,12,18,CANINK);R(6,6,3,16,shade(b,1.2));R(9,8,4,14,b);R(13,6,3,16,shade(b,.78));R(6,6,2,1,'#e0f0ff');R(9,6,4,3,'#0e151d');R(6,13,10,1,shade(b,.55));R(6,17,10,1,shade(b,.55));for(const a of[7,11,14])R(a,14,2,3,shade(b,.9)),R(a,14,2,1,shade(b,1.4));R(5,11,1,8,shade(b,.5));R(16,11,1,8,shade(b,.5))}
 else R(8,6,6,1,'#8a9298');
 R(2,28,18,5,CANINK);for(let i=0;i<8;i++)R(3+i*2,29,2,3,i&1?'#1a181e':'#d8a82e');R(3,29,16,1,'#ffffff30')});
function drawLocker(ox,oy){const m=S.mach;if(!m||!m.ax)return;const X=m.ax-11-ox|0,Y=m.y-39-oy|0;if(!offView(X,Y))putGear(armorPic(S.armor<2?1:0),X,Y)}
/* ----- the workbench and the gunsmith's: a board at the back, a deep top with things on it, drawers below ----- */
const table=(R,c,steel)=>{R(-1,8,28,17,CANINK);R(0,9,26,12,shade(c,1.15));if(!steel)for(const b of[12,15,18])R(0,b,26,1,shade(c,.85));R(0,9,26,2,'#0005');R(0,9,1,12,shade(c,1.4));R(25,10,1,11,shade(c,.9));R(0,21,26,1,shade(c,1.65));R(0,22,26,2,shade(c,.7));R(0,24,26,1,'#0008')};
const under=(R,c)=>{R(0,25,26,11,CANINK);R(10,26,6,9,'#0b0c10');for(const a of[1,16]){panel(R,a,26,9,5,c);panel(R,a,31,9,4,c);for(const b of[28,32])R(a+3,b,3,1,'#d8dee2'),R(a+3,b+1,3,1,'#0007')}R(10,34,6,1,shade(c,.7))};
const benchPic=()=>standPic('bench',26,-10,R=>{const c='#8a5a38';R(-1,-11,28,20,CANINK);R(0,-10,26,2,shade(c,1.6));panel(R,0,-8,26,17,'#74522f');for(let j=0;j<3;j++)for(let i=0;i<8;i++)R(2+i*3,-5+j*4,1,1,'#3f2a18');
 /* on the board, each with its shadow: a saw, a wrench and a can of oil's hook */
 R(4,-3,12,4,'#0005');R(3,-5,4,5,CANINK);R(4,-4,2,3,'#c8402c');R(7,-5,9,3,'#aab4bc');R(7,-5,9,1,'#e4eaee');for(let i=0;i<4;i++)R(8+i*2,-2,1,1,'#7a848c');
 R(20,-4,3,10,'#0005');R(19,-5,3,10,'#8a949c');R(19,-5,1,10,'#d8dee2');R(18,-6,2,3,'#aab4bc');R(21,-6,2,3,'#8a949c');R(5,3,9,3,'#0005');R(4,2,3,3,'#e0b02e');R(7,3,6,1,'#c9ccd2');
 table(R,c);under(R,'#565e68');
 /* on the top: a vise, a tray of screws, a file */
 R(16,13,9,7,'#0005');R(15,9,9,9,CANINK);R(16,10,7,3,'#6f7a84');R(16,10,7,1,'#b4bec6');R(16,13,7,1,CANINK);R(16,14,7,3,'#525c66');R(16,14,7,1,'#8a949c');R(18,17,3,4,CANINK);R(19,17,1,3,'#c9d0d6');R(17,20,5,1,'#c9d0d6');
 R(2,12,8,6,CANINK);R(3,13,6,4,'#3a4048');for(const[a,b]of[[4,13],[6,14],[5,16],[8,15]])R(a,b,1,1,'#e0c878');R(3,17,6,1,'#8a949c');R(11,13,2,5,'#d8762a');R(11,18,2,2,'#9aa4ac');R(11,13,1,5,'#ffa85a')});
function drawBench(ox,oy){const b=S.bench;if(!b)return;const X=b.x-13-ox|0,Y=b.y-39-oy|0;if(!offView(X,Y))putGear(benchPic(),X,Y)}
const smithPic=on=>standPic('smith'+on,26,-13,R=>{const v='#5a4684',c=on?'#ffe08a':'#6a6078',d=on?'#c89a44':'#4a4458';R(-1,-14,28,23,CANINK);R(0,-13,26,2,shade(v,1.7));panel(R,0,-11,26,20,v);R(2,-9,22,14,CANINK);R(3,-8,20,12,on?'#5f38b0':'#2a2140');if(on){R(5,-7,16,9,'#7a4fd0');R(8,-6,10,6,'#9a70ea')}R(3,-8,20,1,'#0007');
 /* a rifle on two hooks, with its shadow on the lit panel */
 for(const[k,b,q]of[[1,1,'#2a184a'],[0,0,0]]){R(4+k,-3+b,15,2,q||c);R(18+k,-3+b,4,1,q||c);R(4+k,-2+b,4,3,q||d);R(10+k,-1+b,2,4,q||d);R(13+k,-1+b,2,2,q||d);R(9+k,-5+b,5,1,q||c)}for(const a of[7,16])R(a,-4,1,3,'#c9d0d6');
 table(R,'#87909c',1);under(R,'#443660');R(3,15,6,3,'#0005');knob(R,3,13,'#c8302c',3);R(12,13,12,6,CANINK);R(13,14,10,4,'#2c3038');R(14,15,6,1,'#c9d0d6');R(14,16,6,1,'#7a848e');R(20,14,2,3,'#8a5632');R(13,17,10,1,'#4a525c')});
function drawSmith(ox,oy){const b=S.smith;if(!b)return;const X=b.x-13-ox|0,Y=b.y-39-oy|0;if(offView(X,Y))return;const on=!b.used;putGear(smithPic(on?1:0),X,Y);if(on&&(S.t*2|0)&1){g.fillStyle='#fff';g.fillRect(X+21,Y-3,1,1);g.fillRect(X+20,Y-4,3,1);g.fillRect(X+21,Y-5,1,3)}}
/* ----- Holdout's machines, part of the room's picture: a drink machine for each perk, the upgrade machine, the power switch ----- */
const perkPic=(k,on)=>standPic('perk'+k+on,22,-3,R=>{const C=on?PERK[k].c:shade(PERK[k].c,.45),D=shade(C,.8);carcass(R,-3,4,D,0,0,22);
 /* a lit header, a little wider than the case */
 R(-1,1,24,12,CANINK);R(0,2,22,10,on?'#fff2c4':'#4a4640');R(0,2,22,1,on?'#fff':'#6a665c');R(20,3,2,9,on?'#e0c88a':'#3a372f');R(0,11,22,1,on?'#d8b870':'#33302a');
 const ic={H:[[8,-5,8,3],[9,-2,6,3],[11,1,2,1]],Q:[[7,-4,3,6],[11,-5,3,7],[15,-4,2,6]],D:[[7,-4,4,2],[7,-1,4,2],[13,-4,4,2],[13,-1,4,2]],F:[[7,-5,4,5],[7,0,9,2]],R:[[11,-5,2,7],[8,-3,8,2]]}[k];for(const[s,q]of[[1,shade(C,.45)],[0,C]])for(const[a,b,w,h]of ic)R(a-1+s,b+9+s,w,h,q);for(const[a,b,w]of ic)R(a-1,b+9,w,1,shade(C,1.35));
 panel(R,1,13,20,21,C);R(2,14,13,12,CANINK);R(3,15,11,10,on?'#1c3038':'#14181c');if(on)R(3,15,11,2,'#4a7a88');for(let i=0;i<3;i++)bottle(R,4+i*3+(i>1?1:0),17,on?C:'#5a6066');pane(R,3,15,11,10);
 R(16,15,4,5,CANINK);R(17,16,2,3,'#c9d0d6');R(17,17,2,1,'#22262c');R(16,22,4,4,CANINK);R(17,23,2,2,on?'#7dffa0':'#3a4a40');chute(R,3,28,15,5);R(1,34,20,1,'#15131a')});
const upgradePic=on=>standPic('up'+on,28,-3,R=>{const c='#54427a';carcass(R,-3,10,c,0,0,28);R(3,-1,22,7,CANINK);R(4,0,20,5,on?'#6a40c0':'#2c2342');if(on)R(6,1,16,3,'#8a60e0');for(const[a,q]of[[5,'#ffd257'],[19,'#6bffd8']])knob(R,a,0,on?q:'#5a5468',4);R(11,1,6,3,'#c9cfd8');R(11,1,6,1,'#fff');
 panel(R,1,8,26,25,c);R(3,11,22,8,CANINK);R(4,12,20,6,'#1a1428');R(5,13,18,3,'#9aa3b2');R(5,13,18,1,'#e0e6ee');R(5,17,18,1,'#5a626e');R(12,10,4,4,'#c9cfd8');for(const a of[4,17]){R(a,21,7,9,CANINK);panel(R,a+1,22,5,7,shade(c,.7));R(a+2,24,3,1,on?'#b08aff':'#4a4458');R(a+2,26,3,1,on?'#b08aff':'#4a4458')}knob(R,12,23,on?'#ffd257':'#6a6478',4);R(1,33,26,2,'#1c1628')});
const switchPic=on=>standPic('sw'+on,20,-1,R=>{const c='#6b7078';carcass(R,-1,5,c,3,0,20);R(8,-7,4,7,CANINK);R(9,-7,2,7,'#8a9298');panel(R,1,5,18,27,c);for(let i=0;i<7;i++)R(3+i*2,7,2,3,i&1?'#1a1a20':'#d8b03a');R(6,12,8,17,CANINK);R(7,13,6,15,'#1c1f26');R(12,13,1,15,'#3a4048');
 const y=on?13:23;R(9,on?16:20,2,5,'#c9d0d6');R(9,on?16:20,1,5,'#fff');R(6,y+2,9,3,'#0006');knob(R,7,y,on?'#4adf7a':'#d23a2c',5);R(3,26,2,2,on?'#7dffa0':'#3f2020');R(15,26,2,2,on?'#7dffa0':'#ff4a3a')});
/* ----- the mystery box. Open, its lid leans back and light comes out ----- */
const boxPic=(gift,o)=>standPic('box'+gift+o,32,o?2:9,R=>{const c=gift?'#b8302c':'#6a4629',b=gift?'#ffd257':'#c7a24a',strap=(x,y,h)=>{R(x,y,4,h,b);R(x,y,1,h,shade(b,1.4));R(x+3,y,1,h,shade(b,.65))};
 if(o){R(0,2,32,14,CANINK);panel(R,1,3,30,11,shade(c,.7));strap(4,3,11);strap(24,3,11);R(0,14,32,10,CANINK);R(1,15,30,8,'#ffb84a');R(3,16,26,6,'#ffe9a0');R(8,17,16,4,'#fffbe0');R(1,15,30,1,'#a8702a')}
 else{R(0,9,32,16,CANINK);R(1,10,30,12,shade(c,1.25));if(!gift)for(const y of[14,18])R(1,y,30,1,shade(c,.9));R(1,10,30,1,shade(c,1.05));R(1,10,1,12,shade(c,1.6));R(1,22,30,1,shade(c,1.8));strap(4,10,13);strap(24,10,13)}
 R(0,23,32,13,CANINK);panel(R,1,24,30,11,c);if(!gift)R(1,29,30,1,shade(c,.6));strap(4,24,11);strap(24,24,11);if(!o)R(1,24,30,1,'#0007');
 if(gift){R(14,o?24:10,4,o?11:25,b);R(14,o?24:10,1,o?11:25,shade(b,1.4));if(!o){R(9,6,6,6,CANINK);R(10,7,4,4,b);R(17,6,6,6,CANINK);R(18,7,4,4,b);knob(R,14,8,shade(b,.85),4)}}
 else{const q=(x,y,s)=>{for(const[a,d,w,h]of[[0,0,6,2],[4,2,2,2],[2,4,2,2],[2,7,2,2]])R(x+a,y+d,w,h,s)};if(!o){q(14,13,'#2c1a0c');q(13,12,'#ffd257')}else{q(14,26,'#2c1a0c');q(13,25,'#ffd257')}}});
const drawBox=(gift,o,x,y)=>putGear(boxPic(gift,o),x-16,y-22);
/* ----- what a floor asks of you. s.t runs up to the job's need while you stand there ----- */
const jobPic={
 power:()=>standPic('power',24,-1,R=>{const c='#6a7078';R(4,-22,3,22,CANINK);R(5,-22,1,22,'#8a9298');R(16,-22,3,22,CANINK);R(17,-22,1,22,'#8a9298');carcass(R,-1,7,c);panel(R,1,7,22,26,c);R(3,9,11,17,CANINK);R(4,10,9,15,'#1c1f26');R(12,10,1,15,'#3a4048');R(4,10,9,1,'#0a0b0e');for(let i=0;i<3;i++)R(16,10+i*4,6,3,CANINK),R(17,11+i*4,4,1,['#d8a82e','#c9d0d6','#c8402c'][i]);for(let i=0;i<10;i++)R(2+i*2,29,2,3,i&1?'#1a181e':'#d8a82e');R(1,33,22,2,'#3a3e46')}),
 valve:()=>standPic('valve',28,10,R=>{const c='#6f8088',row=[.55,1.1,1.5,1.25,1,.85,.65,.45];for(const a of[2,22])R(a,24,5,12,CANINK),R(a+1,24,2,11,'#7a848a'),R(a+3,24,1,11,'#4a5258'),R(a-1,34,7,2,CANINK);R(-6,14,40,10,CANINK);row.forEach((k,i)=>R(-6,15+i,40,1,shade(c,k)));for(const a of[-1,24]){R(a,12,6,14,CANINK);row.forEach((k,i)=>R(a+1,13+i*1.5|0,4,2,shade('#8a7a5a',k)));R(a+2,15,1,1,'#2a2418');R(a+2,22,1,1,'#2a2418')}R(10,8,8,20,CANINK);for(let i=0;i<6;i++)R(11+i,9,1,18,shade(c,[1.4,1.6,1.2,1,.8,.55][i]))}),
 safe:o=>standPic('safe'+o,24,o?1:1,R=>{const c='#4c5666';carcass(R,1,10,c);R(3,4,9,4,shade(c,1.5));panel(R,1,12,22,21,c);for(const a of[2,18])R(a,34,4,2,CANINK);
  if(o){hollow(R,2,13,20,19,c);ledge(R,4,22,16,c);R(6,17,8,4,'#5fa06a');R(6,17,8,1,'#a8d8a8');R(9,17,2,4,'#efe8d0');for(const[a,b]of[[5,28],[10,28],[7,25]])R(a,b,6,3,'#a87a24'),R(a,b,5,2,'#e8bc4a'),R(a,b,4,1,'#fff0a8');leaf(R,23,13,20,1,'#7a869a',7);for(const b of[18,24])R(30,b+3,2,2,'#e4e8ee')}
  else{R(3,14,18,17,CANINK);panel(R,4,15,16,15,shade(c,1.25));for(const b of[16,26])R(2,b,3,4,CANINK),R(2,b+1,2,2,'#aab4c0');R(17,20,2,7,CANINK);R(17,20,1,6,'#e0b83a')}R(1,33,22,1,'#262c36')}),
 radio:()=>standPic('radio',24,13,R=>{const c='#7a5232';/* a set on a small table */R(0,14,24,14,CANINK);R(1,15,22,9,shade(c,1.2));R(1,18,22,1,shade(c,.95));R(1,24,22,1,shade(c,1.6));R(1,25,22,2,shade(c,.7));for(const a of[1,20])R(a,27,3,9,CANINK),R(a+1,27,1,8,shade(c,.8));R(4,28,16,4,'#0006');
  R(3,18,19,4,'#0005');const q='#6f5a34';R(2,1,20,20,CANINK);R(3,2,18,5,shade(q,1.35));R(3,2,18,1,shade(q,1.1));R(3,7,18,1,shade(q,1.8));panel(R,3,8,18,12,q);R(4,9,8,9,CANINK);for(let i=0;i<4;i++)R(5,10+i*2,6,1,'#a88c58');R(13,9,7,5,CANINK);R(14,10,5,3,'#6a5424');R(8,0,7,2,CANINK);R(9,0,5,1,'#c9a06a')}),
 fuse:()=>standPic('fuse',22,-3,R=>{const c='#5a6e5c';R(9,-22,4,20,CANINK);R(10,-22,1,20,'#9aa4a0');R(11,-22,1,20,'#5a645e');carcass(R,-3,7,c,0,0,22);panel(R,1,5,20,28,c);R(3,7,16,17,CANINK);R(4,8,14,15,'#161a1e');R(4,8,14,2,'#0a0c0e');R(3,26,16,5,shade(c,.7));R(4,27,9,1,'#d8d2bc');R(4,29,6,1,'#d8d2bc');R(1,33,20,2,'#2a342c')})};
/* a glass fuse with brass caps, standing */
const fuseTube=(x,y,hot)=>{const R=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)};R(0,0,4,11,'#8a949a');R(0,0,1,11,'#f0f4f4');R(1,2,2,7,hot?'#ffd98a':'#e8e0c8');R(1,3,1,5,hot?'#c8762a':'#8a5a3a');for(const b of[0,9])R(0,b,4,2,'#c8982e'),R(0,b,2,1,'#ffe08a')};
function drawJobGear(J,s,x,y,on){
 const X=x-12|0,Y=y-38|0,R=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect(X+a,Y+b,w,h)},need=JOBS[J.k].need,q=on?1:Math.min(1,s.t/need);
 if(J.k==='power'){putGear(jobPic.power(),X,Y);const b=22-Math.round(q*11);/* the lever goes up as you hold it */R(7,Math.min(b+2,17),3,Math.abs(17-b)+2,'#c9d0d6');R(7,Math.min(b+2,17),1,Math.abs(17-b)+2,'#fff');R(5,b+4,8,2,'#0007');knob(R,6,b,'#d8a82e',5);R(17,23,4,3,on?'#5dff8a':'#ff4a3a');R(17,23,2,1,on?'#d8ffe0':'#ffb0a0');return true}
 if(J.k==='valve'){putGear(jobPic.valve(),X-2,Y);const a=s.t*5,c=on?'#4fae60':'#c83a2a',cx=12,cy=15;
  for(const k of[1,0]){for(let i=0;i<28;i++){const u=i*TAU/28,p=cx+Math.cos(u)*9.5|0,v=cy+Math.sin(u)*9.5|0;k?R(p-1,v-1,5,5,CANINK):R(p,v,3,3,shade(c,1-.4*Math.sin(u+.6)))}for(let i=0;i<4;i++){const u=a+i*PI/2;for(let r=2;r<9;r++){const p=cx+Math.cos(u)*r|0,v=cy+Math.sin(u)*r|0;k?R(p-1,v-1,4,4,CANINK):R(p,v,2,2,shade(c,1.15-.3*Math.sin(u)))}}}knob(R,cx-1,cy-1,'#d8d2bc',4);
  if(!on&&!J.done&&!J.over){const k=(S.t*9|0)%4;g.globalAlpha=.5;R(1+k,2-k*3,5,5,'#dfe9ee');R(20-k,5-k*3,4,4,'#dfe9ee');R(4+k*2,-6-k*2,3,3,'#dfe9ee');g.globalAlpha=1}return true}
 if(J.k==='safe'){putGear(jobPic.safe(on?1:0),X,Y);if(!on){const u=s.t*6;knob(R,8,18,'#c9cfd8',7);for(let i=0;i<4;i++)R(11+Math.cos(u+i*PI/2)*2.6|0,21+Math.sin(u+i*PI/2)*2.6|0,1,1,i?'#6a727e':'#c8302c');R(11,21,1,1,'#22262c')}return true}
 if(J.k==='radio'){putGear(jobPic.radio(),X,Y);R(18,-11,3,14,CANINK);R(19,-11,1,13,'#dfe4e8');knob(R,18,-13,'#ff4a3a',3);R(14,10,5,3,on||(S.t*3|0)&1?'#ffd98a':'#a8803c');R(14+(S.t*2|0)%5,10,1,3,'#c8302c');knob(R,14,16,'#d8d0bc',2);knob(R,18,16,'#d8d0bc',2);return true}
 if(J.k==='fuse'&&s!==J.spots[0]){putGear(jobPic.fuse(),X+1,Y);for(let i=0;i<3;i++)if(i!==1||J.live)fuseTube(X+6+i*5,Y+11,J.live);else R(11,12,4,1,'#5a4a24'),R(11,21,4,1,'#5a4a24');R(16,27,3,3,J.live?'#5dff8a':'#ff4a3a');R(16,27,1,1,'#fff');return true}
 return false;
}
