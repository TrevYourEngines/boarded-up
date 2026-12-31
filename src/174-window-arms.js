/* ===== 5b. A zombie's arms through a window =====
   Drawing only: when it hits, and how far it reaches, is clawThrough() in 170. One hand holds on to the boards. The other comes through the gap,
   rears back to the side, and rakes across you. It lands on the very moment that hurts, then draws back while the zombie waits.
   The arms have its own skin and sleeve, start at its shoulders and bend at the elbow. In the meantime its picture has none (chr with bare) */
/* 0 to 1 is the windup and the blow, up to 1.75 the arm goes back. -1 when it isn't swinging */
const swipeAt=z=>z.st!=='tear'||S.pair&&z.prey?-1:z.atk>0?1-z.atk/.4:z.cd>.7&&z.cd<=1&&z.side?1+(1-z.cd)/.4:-1;
/* where the raking hand is: how far to the side, and how far out, as a part of the full reach */
const swipePath=t=>{const e=q=>q*q*(3-2*q);if(t<.5){const q=e(t/.5);return[.35+.6*q,.2+.45*q]}if(t<1){const q=(t-.5)/.5;return[.95-1.1*q*q,.65+.35*q]}const q=e(Math.min(1,(t-1)/.75));return[-.15-.65*Math.min(1,q*2),1-.85*q]};
/* its two shoulders on the screen, in the order left, right */
function shouldersOf(z,ox,oy){
 let x=Math.round(z.x-ox),y=Math.round(z.y-oy);if(z.atk>0){const l=Math.round(Math.sin(clamp(1-z.atk/.4,0,1)*PI)*4),a=Math.atan2(S.p.y-z.y,S.p.x-z.x);x+=Math.round(Math.cos(a)*l);y+=Math.round(Math.sin(a)*l)}
 y-=18+BUILDS[buildOf(z)][0];return z.w.nx?[[x+z.w.nx*2,y-1],[x-z.w.nx,y+2]]:[[x-7,y],[x+7,y]];
}
function handSpot(z,ox,oy,t){
 const w=z.w,X=w.cx-ox,Y=w.cy-oy-(w.nx?7:0),dx=S.p.x-ox-X,dy=S.p.y-oy-(w.ny>0?16:12)-Y,n=w.nx||w.ny,
  /* never back through the wall */
  a=w.nx?Math.atan2(clamp(dy,-14,18),Math.max(12,dx*n)*n):Math.atan2(Math.max(12,dy*n)*n,clamp(dx,-16,16)),d=clamp(hyp(dx,dy)+2,18,30),[s,r]=swipePath(t),b=a+s*z.side;return[X+Math.cos(b)*d*r,Y+Math.sin(b)*d*r,a-z.side*(t>.5?.5:-.3)];
}
/* dabs along a line, fat to thin: first all in ink, then the color, lit from above */
function armBits(g,p,line){
 for(let i=0;i<p.length-1;i++){const[x,y,r]=p[i],[u,v,s,c]=p[i+1],n=Math.max(2,Math.ceil(hyp(u-x,v-y)));for(let j=0;j<=n;j++){const q=j/n,a=Math.round(x+(u-x)*q),b=Math.round(y+(v-y)*q),k=Math.round(r+(s-r)*q);
  if(line){g.fillStyle=CLAWINK;g.fillRect(a-(k>>1)-1,b-(k>>1),k+2,k);g.fillRect(a-(k>>1),b-(k>>1)-1,k,k+2)}else{g.fillStyle=c[1];g.fillRect(a-(k>>1),b-(k>>1),k,k)}}
  if(!line)for(const[o,m]of[[0,0],[-1,2]])for(let j=0;j<=n;j++){const q=j/n,a=Math.round(x+(u-x)*q),b=Math.round(y+(v-y)*q),k=Math.round(r+(s-r)*q);g.fillStyle=c[m];o?g.fillRect(a-(k>>1),b-(k>>1),Math.max(1,k-2),1):g.fillRect(a-(k>>1),b-(k>>1)+k-1,k,1)}}
}
const CLAWINK='#14100e';
function skinOf(z){
 const L=wears(z.k,z.v,numOf(z)),D=DRESS[z.k]||{},w=z.hit>0,t=c=>w?['#fff','#fff','#fff']:[shade(c,.66),c,shade(c,1.28)],s=D.glove||L.skin,a=sleeveOf(z.k,L);
 return{skin:t(s),arm:D.long?t(a):0,top:t(a),nail:w?'#fff':'#e6e0bc',blood:w?'#fff':CFG.blood?'#7a1f1c':'#4a4c3c'};
}
/* one arm: sleeve to the elbow, torn, then bare to the wrist. bend: which way the elbow goes */
function oneArm(g,s,h,bend,q){
 const dx=h[0]-s[0],dy=h[1]-s[1],d=hyp(dx,dy)||1,L=Math.max(10,d*.51),k=Math.sqrt(Math.max(0,L*L-d*d/4))*bend,e=[s[0]+dx*.48-dy/d*k,s[1]+dy*.48+dx/d*k],m=[s[0]+(e[0]-s[0])*.8,s[1]+(e[1]-s[1])*.8];
 const p=[[s[0],s[1],4],[m[0],m[1],4,q.top],[e[0],e[1],3,q.arm||q.skin],[h[0],h[1],3,q.arm||q.skin]];armBits(g,p,true);armBits(g,p,false);
 g.fillStyle=q.blood;g.fillRect(Math.round(e[0]+(h[0]-e[0])*.35),Math.round(e[1]+(h[1]-e[1])*.35),2,1);g.fillRect(Math.round(e[0]+(h[0]-e[0])*.6)-1,Math.round(e[1]+(h[1]-e[1])*.6),2,2);
}
/* a palm, three spread fingers with nails, and a thumb. a: where they point, open: how far they spread */
function clawHand(g,x,y,a,open,q,thumb){
 x=Math.round(x);y=Math.round(y);const F=[-1,0,1].map(i=>[a+i*open,i?5:6]);F.push([a+thumb*1.5,4]);
 const dot=(c,b,r,k)=>{g.fillStyle=c;g.fillRect(Math.round(x+Math.cos(b)*r)-(k>>1),Math.round(y+Math.sin(b)*r)-(k>>1),k,k)};
 for(const[b,l]of F)for(let r=2;r<=l;r++)dot(CLAWINK,b,r,r===l?3:4);g.fillStyle=CLAWINK;g.fillRect(x-3,y-2,6,5);g.fillRect(x-2,y-3,4,7);
 g.fillStyle=q.skin[1];g.fillRect(x-2,y-2,4,5);g.fillStyle=q.skin[2];g.fillRect(x-2,y-2,3,1);for(const[b,l]of F){for(let r=2;r<l;r++)dot(q.skin[r>2?2:1],b,r,r>2?1:2);dot(q.nail,b,l,1)}
}
/* front: the part inside the room, for a hand that comes from beside or below you and so passes in front */
function drawArms(g,z,ox,oy,front){
 const t=swipeAt(z);if(t<0)return;const w=z.w,q=skinOf(z),X=w.cx-ox,Y=w.cy-oy,sh=shouldersOf(z,ox,oy),h=handSpot(z,ox,oy,t),n=w.nx||w.ny,
  /* the arm on the side it swings from */
  i=w.nx?0:(w.ny>0?-1:1)*z.side>0?1:0,out=w.nx?-w.nx*z.side:(i?1:-1)*-w.ny,o=sh[1-i];
 g.save();if(front){g.beginPath();w.nx?g.rect(w.nx>0?X+13:X-73,Y-70,60,140):g.rect(X-70,Y-73,140,60);g.clip()}
 else if(w.boards){/* the hand that holds on: its fingers curl over the last board */
  const G=w.nx?[X+w.nx*7,Y+7]:[X+(i?-6:6),Y+w.ny*6],c=w.nx?w.nx>0?0:PI:PI/2*n;oneArm(g,o,G,w.nx?w.nx:(i?-1:1)*-w.ny,q);clawHand(g,G[0],G[1],c,.45,q,i?-1:1)}
 oneArm(g,sh[i],h,out,q);clawHand(g,h[0],h[1],h[2],t<.5?.62:t<1?.5:.35,q,z.side);
 if(!front&&w.boards)drawWindow(g,w,ox,oy,true);
 /* below a window it stands with its back to you, so its head hides its arms. The boards still hide its head */
 if(!front&&w.ny<0){g.beginPath();g.rect(X-40,Y-12+w.boards*4,80,80);g.clip();drawZ(z,ox,oy)}g.restore();
}
/* three pale scratches where the claws have just been, over everybody */
function drawRakes(g,z,ox,oy){
 const t=swipeAt(z);if(t<.62||t>1.3)return;const a=Math.max(.5,t-.34),b=Math.min(t,1.12),fade=t>1?1-(t-1)/.3:1;
 for(const k of[-4,0,4])for(let u=a;u<b;u+=.02){const[x,y,d]=handSpot(z,ox,oy,u),c=(u-a)/(b-a||1);g.globalAlpha=fade*c*.85;g.fillStyle=k?'#efe6c4':'#fffbe6';const r=6+k,s=c>.6&&!k?2:1;g.fillRect(Math.round(x+Math.cos(d)*r),Math.round(y+Math.sin(d)*r),s,s)}
 g.globalAlpha=1;
}
