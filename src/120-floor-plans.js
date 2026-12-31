/* the plans' own data: room names, which tiles are whose, lamps, and the walls that can carry things */
const PLAN=@@floors.json@@;
/* the lobby is met once. Under it, each floor comes plain and mirrored */
const hall=(k,q)=>{MAPS[k]=q},biggest=(a,k)=>a.filter(q=>q[0]===k).sort((p,q)=>q[3]*q[4]-p[3]*p[4])[0].slice(1);
const cutOf=c=>{const q=FLOORS[c.of],of=a=>c.r.map(k=>a[k]);return{...q,...c,walls:of(q.walls),mini:of(q.mini),pins:of(q.pins),floor:(K,k,...a)=>q.floor(K,c.r[k],...a),wall:(K,k,...a)=>q.wall(K,c.r[k],...a)}};
[...FLOORS,...CUTS.map(cutOf),...WOODS,...TRAIN,...TOWER,...LABS].forEach((q,i)=>{const D=PLAN[i],rows=DEEP[i],W=rows[0].length,m={...BASE,...q,rows,runs:D.runs,blood:D.blood,lamps:D.lamps,areas:D.areas,rooms:D.rooms.map((n,k)=>[n,...biggest(D.areas,k)]),floors:[[0,rows.length]]},flat=q.flat;if(m.under){const s=q.r?q.of:i<10?i:0;m.ground=s?soil:q.lab?bedrock:dirt;if(s)m.sub=s;if(q.lab)m.rock=+q.key[1];m.flat=function(K){flat.call(this,K);hatch(K,...D.P)}}if(q.key){hall(q.key,m);return}const k=q.r?'d'+q.of+'s':'d'+i;hall(k,m);if(q.r&&!q.late)return;
 hall(k+'m',{...m,flip:true,rows:rows.map(s=>[...s].reverse().join('')),rooms:m.rooms.map(([n,x,y,w,h])=>[n,W-x-w,y,w,h]),areas:D.areas.map(([r,x,y,w,h])=>[r,W-x-w,y,w,h]),lamps:D.lamps.map(([x,y,b])=>[W-x,y,b]),glows:(q.glows||[]).map(([c,x,y,r,a])=>[c,W-x,y,r,a]),tree:q.tree?[W-q.tree[0],q.tree[1]]:BASE.tree})});
/* the way down: a steel shutter with a red light until the floor is clear, then lit steps */
function drawExit(d,ox,oy){
 /* the roof's way down is the service elevator, and it goes further than the stairs did */
 if(MP.lift){const X=d.t[0].x*TS-ox,Y=d.t[0].y*TS-oy,o=S.open.a,w=o?4:35,R=(x,y,w,h,q)=>{g.fillStyle=q;g.fillRect(X+x|0,Y+y|0,w,h)};if(X>VW+20||Y>VH+20||X<-92||Y<-60)return;
  R(-5,-33,82,57,'#0d0b10');R(-4,-32,80,56,'#5f6872');R(-4,-32,80,2,'#98a2ac');R(0,-24,72,48,'#1a1410');if(o){R(4,-22,64,46,'#e8c878');R(4,8,64,16,'#a8843c');for(const a of[14,34,54])R(a,-18,2,24,'#c09a4a')}
  R(1,-23,w,47,'#a4aeb8');R(w,-23,1,47,'#5a636e');R(71-w,-23,w,47,'#98a2ac');R(71-w,-23,1,47,'#d8e0e6');R(30,-31,12,5,'#0d0b10');R(32,-30,8,3,o?'#5dff8a':'#ff4a3a');return}
 if(MP.yard){const X=d.t[0].x*TS-ox,Y=d.t[0].y*TS-oy,o=S.open.a,R=(x,y,w,h,q)=>{g.fillStyle=q;g.fillRect(X+x|0,Y+y|0,w,h)};if(X>VW+20||Y>VH+20||X<-92||Y<-60)return;
  R(0,0,72,24,'#4a453e');for(const a of[-6,68]){R(a-1,-7,12,32,'#0d0b10');R(a,-6,10,30,'#9aa3a6');R(a,-6,10,3,'#d8dcde');R(a+2,0,6,5,o?'#5dff8a':'#ff4a3a')}
  if(o){R(-4,-48,8,44,'#0d0b10');for(let i=0;i<5;i++)R(-3,-47+i*9,6,8,i&1?'#e8e4d8':'#c8302c')}else{R(0,6,72,9,'#0d0b10');for(let i=0;i<8;i++)R(i*9,7,9,7,i&1?'#e8e4d8':'#c8302c')}return}
 if(MP.rail){const X=d.t[0].x*TS-ox,Y=d.t[0].y*TS-oy;if(Y<VH+20&&Y>-40)trainDoor(X,Y,72,S.open.a);return}
 if(MP.woods){const X=d.t[0].x*TS-ox,Y=d.t[0].y*TS-oy,o=S.open.a,R=(x,y,w,h,q)=>{g.fillStyle=q;g.fillRect(X+x,Y+y,w,h)};if(X>VW+20||Y>VH+20||X<-92||Y<-40)return;
  R(0,0,72,24,'#33291d');for(let i=0;i<5;i++)R(8+i*13,3+i%2*9,7,3,'#4a3b2a');for(const a of[-5,69]){R(a-1,-15,10,40,'#0d0b10');R(a,-14,8,37,'#5f4a34');R(a,-14,2,37,'#86694a')}R(-6,-19,86,7,'#0d0b10');R(-5,-18,84,5,'#6f5238');
  if(o){for(const[a,s]of[[3,1],[65,-1]])for(let i=0;i<4;i++)R(a+s*i*2,-6+i*6,4,8,i&1?'#86694a':'#5f4a34')}else{for(let i=0;i<3;i++){R(3,1+i*7,66,6,'#17110c');R(3,2+i*7,66,4,i&1?'#6f5238':'#7a5a3e')}R(30,5,12,11,'#0d0b10');R(31,6,10,9,'#c9a04e');R(35,9,2,4,'#1a120e')}
  R(33,-17,6,3,o?'#5dff8a':'#ff4a3a');return}
 const X=d.t[0].x*TS-ox,Y=d.t[0].y*TS-oy,R=(x,y,w,h,q)=>{g.fillStyle=q;g.fillRect(X+x,Y+y,w,h)},o=S.open[d.k];if(X>VW+20||Y>VH+20||X<-92||Y<-30)return;
 R(-5,-7,82,31,'#0d0b10');R(-4,-6,80,30,'#6b7078');R(-4,-6,80,2,'#9aa0a8');R(0,0,72,24,'#0a090d');
 if(o){for(let i=0;i<4;i++){const q=['#8a7a60','#6a5c48','#463c30','#262019'][i],y=18-i*6;R(2+i*3,y,68-i*6,6,q);R(2+i*3,y,68-i*6,1,shade(q,1.35))}}
 else{for(let i=0;i<5;i++){R(1,i*4,70,4,i&1?'#565b64':'#626770');R(1,i*4,70,1,'#7f858f')}for(let i=0;i<9;i++)R(1+i*8,20,4,4,'#d8a82e'),R(5+i*8,20,3,4,'#1a181e')}
 R(31,-6,10,5,'#0d0b10');R(33,-5,6,3,o?'#5dff8a':'#ff4a3a');
}
