/* ===== 5l. Play in the woods: fog, campfires and the stag ===== */
/* how far you can see, in pixels. S.clear runs from 0 in the fog to 1 once the fires are lit */
const FOGR=6.2*24;
const sight=()=>MP.woods?FOGR*(1+.9*(S.clear||0)):1e9;
function stepWoods(dt){if(!MP.woods)return;const J=S.job,lit=S.M.deep?J&&J.k==='fires'&&J.done||S.phase==='exit':S.power;S.clear=clamp((S.clear||0)+(lit?dt:-dt)*.7,0,1)}
let FOG=null;
function drawFog(ox,oy,T){
 if(!MP.woods)return;if(!FOG){FOG=mkc(128,128);const q=FOG.getContext('2d'),d=q.createRadialGradient(64,64,26,64,64,64);d.addColorStop(0,'rgba(38,50,62,0)');d.addColorStop(.45,'rgba(38,50,62,.34)');d.addColorStop(1,'rgba(38,50,62,1)');q.fillStyle=d;q.fillRect(0,0,128,128)}
 const r=sight()*1.04,x=S.p.x-ox,y=S.p.y-10-oy,a=.93-.35*(S.clear||0);g.globalAlpha=a;g.imageSmoothingEnabled=true;g.drawImage(FOG,x-r,y-r,r*2,r*2);g.imageSmoothingEnabled=false;g.fillStyle='#26323e';
 const X0=x-r|0,Y0=y-r|0,X1=Math.ceil(x+r),Y1=Math.ceil(y+r);if(Y0>0)g.fillRect(0,0,VW,Y0);if(Y1<VH)g.fillRect(0,Y1,VW,VH-Y1);const t=Math.max(0,Y0),b=Math.min(VH,Y1);if(X0>0)g.fillRect(0,t,X0,b-t);if(X1<VW)g.fillRect(X1,t,VW-X1,b-t);
 /* wisps that drift past */
 for(let i=0;i<9;i++){const w=90+i%3*40,u=wrap(i*83.7+T*(7+i%4*3)-ox,VW+w)-w/2,v=wrap(i*57.1+Math.sin(T*.2+i)*14-oy,VH);g.globalAlpha=.1*a;g.drawImage(tint('#a8bccb'),u-w/2,v-w/4,w,w/2)}
 g.globalAlpha=1;
}
/* the stag: it runs in the trees where you can't hit it, then comes straight through. Rocks and trunks stop it cold */
BOSS.push({n:'The Old Stag',hp:15,sp:1.6,gap:1});
function stag(z,dt){
 const p=S.p,hot=z.hp<z.max/2,q=Math.pow(.88,z.lap),d=hyp(p.x-z.x,p.y-z.y)||1,cx=MW/2,cy=MH/2;z.kx*=.5;z.ky*=.5;
 if(!z.mode){z.mode='circle';z.under=true;z.tt=2.6;z.a=-PI/2;z.dir=1;z.runs=0}
 z.tt-=dt;
 if(z.mode==='circle'){z.stun=0;z.a+=z.dir*dt*(hot?1.5:1.15);const x=cx+Math.cos(z.a)*(cx-22),y=cy+Math.sin(z.a)*(cy-20);face(z,x-z.x,y-z.y);z.x+=(x-z.x)*Math.min(1,dt*5);z.y+=(y-z.y)*Math.min(1,dt*5);z.anim+=dt*14;sfx('hoof',230);
  if(z.tt<=0){z.mode='aim';z.tt=(hot?.75:.95)*q;z.runs=hot?1:0;sfx('bray')}return}
 if(z.mode==='aim'){z.stun=0;if(z.tt>.28)z.ca=Math.atan2(p.y-z.y,p.x-z.x);face(z,Math.cos(z.ca),Math.sin(z.ca));if(z.tt<=0){z.mode='rush';z.under=false;z.hitc=false;z.tt=Math.min(1.5,(d+70)/(11*TS))}return}
 if(z.mode==='rush'){z.stun=0;const v=11*TS*dt;z.x+=Math.cos(z.ca)*v;z.y+=Math.sin(z.ca)*v;z.anim+=dt*20;sfx('hoof',110);if(rnd()<.6)burst(z.x,z.y,2,1,['#4a3b2a','#46603a'],40);
  if(!z.hitc&&hyp(p.x-z.x,p.y-z.y)<27){z.hitc=true;hurtP(44,z.ca+PI,'stag');}
  const c=at(z.x/TS|0,z.y/TS|0),out=!isFloor(c);
  if(c==='O'){z.x-=Math.cos(z.ca)*20;z.y-=Math.sin(z.ca)*20;resolve(z);z.mode='open';z.tt=5.4;z.stun=z.daze=2.6;S.shake=Math.max(S.shake,10);sfx('boom',200);burst(z.x,z.y,20,14,['#8a8f96','#5a412c'],90);float(z.x,z.y-50,'DAZED','#ffd257');return}
  if(z.tt<=0&&!out){if(z.runs>0){z.runs--;z.mode='aim';z.tt=.6;return}z.mode='open';z.tt=hot?3.6:4.4;return}
  if(z.tt<-1||z.x<14||z.y<14||z.x>MW-14||z.y>MH-14){z.mode='circle';z.under=true;z.tt=1.2;z.a=Math.atan2((z.y-cy)/cy,(z.x-cx)/cx)}
  return}
 /* open: it fights like any big zombie, then bolts for the trees */
 if(z.tt<=0){z.mode='leave';z.stun=0;z.under=true;z.a=Math.atan2((z.y-cy)/cy,(z.x-cx)/cx);z.dir=rnd()<.5?1:-1;z.mode='circle';z.tt=(hot?1.9:2.8)*q;sfx('bray')}
}
const stagBusy=z=>z.mode!=='open';
/* what you see of it from the clearing is two eyes, higher than a man's */
function stagEyes(ox,oy){const z=S.boss;if(!z||z.b!==4||!z.under)return;const x=z.x-ox|0,y=z.y-oy-34|0,s=z.flip?-1:1;g.globalAlpha=z.mode==='aim'?1:.75;g.fillStyle=z.mode==='aim'?'#ff5a3a':'#ffe9a0';g.fillRect(x+s*8,y,3,2);g.fillRect(x+s*14,y,3,2);g.globalAlpha=.3;g.drawImage(tint(z.mode==='aim'?'#ff5a3a':'#ffe9a0'),x+s*11-16,y-15,32,32);g.globalAlpha=1}
function stagLine(ox,oy){const z=S.boss;if(!z||z.b!==4||z.mode!=='aim'||z.ca===undefined)return;g.save();g.translate(z.x-ox,z.y-oy-4);g.rotate(z.ca);g.globalAlpha=(z.tt*14|0)&1?.45:.25;g.fillStyle='#ff4a3a';g.fillRect(10,-13,hyp(S.p.x-z.x,S.p.y-z.y)+60,26);g.restore();g.globalAlpha=1}
/* a deer gone wrong: too tall, ribs showing, antlers like a dead tree */
BART.push((R,s)=>{
 for(const[x,o]of[[11,s],[17,-s],[29,s],[35,-s]]){R(x,36+o,4,14-o,'#3a2c22');R(x,48,5,2,'#15110f')}
 R(8,22,33,17,'#5a4432');R(8,22,33,4,'#7a5e46');R(10,36,29,3,'#3a2c22');for(let i=0;i<5;i++)R(15+i*4,27,2,9,'#c9bfa6');R(14,31,22,1,'#3a1a16');R(6,24,4,7,'#7a5e46');
 R(30,12,10,15,'#5a4432');R(30,12,3,15,'#7a5e46');R(31,5,15,11,'#c9bfa6');R(31,5,15,2,'#efe6cc');R(42,10,7,6,'#b0a68c');R(35,8,4,4,'#15110f');R(36,9,2,2,'#ff5a3a');R(42,8,3,3,'#15110f');for(let i=0;i<3;i++)R(41+i*3,15,1,3,'#efe6cc');
 for(const[x,y,w,h]of[[31,-1,2,7],[27,-2,6,2],[26,-7+7,2,3],[23,2,5,2],[40,-1,2,7],[40,-2,7,2],[46,0,2,3],[35,0,2,5]])R(x,Math.max(0,y),w,h,'#8a7a5e');R(24,0,3,5,'#8a7a5e');R(20,3,5,2,'#8a7a5e');R(12,20,8,3,'#46603a');R(22,38,6,5,'#7a1f1c')});
