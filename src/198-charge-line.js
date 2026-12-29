/* ===== 5c2. The red strip in front of a boss that is about to charge =====
   The boss's own run is played ahead with a stand-in, so the strip bends along walls and ends where the boss will.
   It is as wide as the reach of the hit: with your feet off the red, you are safe */
const CHARGE={v:9,t:1.25,hit:28},RUSH={v:11,hit:27};
/* one step of the Night Manager's charge, for the boss and its stand-in alike. True when a wall stops it */
function chargeStep(o,a){const v=CHARGE.v*TS*DT,x=o.x,y=o.y;o.x+=Math.cos(a)*v;o.y+=Math.sin(a)*v;resolve(o);return hyp(o.x-x,o.y-y)<v*.45}
function chargePath(z){const o={x:z.x,y:z.y,r:z.r},P=[[o.x,o.y]];for(let t=CHARGE.t;t>0;){t-=DT;const wall=chargeStep(o,z.ca);P.push([o.x,o.y]);if(wall)break}return P}
/* how long the stag's rush lasts: past the spot you stood on when it made up its mind */
const rushTime=z=>Math.min(1.5,z.far/(RUSH.v*TS)),offMap=o=>o.x<14||o.y<14||o.x>MW-14||o.y>MH-14;
function rushPath(z){const o={x:z.x,y:z.y},P=[[o.x,o.y]],v=RUSH.v*TS*DT;for(let t=rushTime(z);;){t-=DT;o.x+=Math.cos(z.ca)*v;o.y+=Math.sin(z.ca)*v;P.push([o.x,o.y]);const c=at(o.x/TS|0,o.y/TS|0);if(c==='O'||t<=0&&isFloor(c)||t<-1||offMap(o))return P}}
let CL=null;
/* P: the path. w: half its width. q: 0 to 1, how much of the warning is over. on: the direction is final */
function drawCharge(P,w,q,on,ox,oy){
 if(P.length<2)return;if(!CL||CL.width!==VW||CL.height!==VH)CL=mkc(VW,VH);
 const c=CL.getContext('2d'),line=(n,W,col,op)=>{c.globalCompositeOperation=op||'source-over';c.strokeStyle=col;c.lineWidth=W;c.beginPath();for(let i=0;i<=n;i++)c.lineTo(P[i][0]-ox,P[i][1]-oy);c.stroke()},N=P.length-1;
 c.clearRect(0,0,VW,VH);c.lineCap=c.lineJoin='round';
 /* a bright rim around a see-through floor */
 line(N,w*2,on?'#ffb09a':'#ff5a4a');line(N,w*2-4,'#000','destination-out');line(N,w*2-4,on?'rgba(255,58,42,.42)':'rgba(214,40,40,.24)','destination-over');
 /* it fills up from the boss, and the charge starts when it is full */
 const n=Math.round(N*clamp(q,0,1));if(n>0)line(n,w*2-10,'rgba(255,92,60,.34)','source-over');
 /* arrows that run the way it will */
 c.globalCompositeOperation='source-over';c.strokeStyle=on?'#ffe9a0':'#ff9a80';c.lineWidth=4;c.lineCap='butt';c.lineJoin='miter';const step=hyp(P[1][0]-P[0][0],P[1][1]-P[0][1])||1,gap=Math.max(4,Math.round(30/step)),k0=(S.t*(on?70:32)|0)%gap;
 for(let i=k0;i<N;i+=gap){const[x,y]=P[i],a=Math.atan2(P[i+1][1]-y,P[i+1][0]-x),u=Math.cos(a),v=Math.sin(a);c.globalAlpha=Math.min(1,i/gap,(N-i)/gap+.3);
  c.beginPath();for(const[f,s]of[[-5,-10],[5,0],[-5,10]])c.lineTo(x-ox+u*f-v*s,y-oy+v*f+u*s);c.stroke()}
 c.globalAlpha=1;g.globalAlpha=on?.95:.8;g.drawImage(CL,0,0);g.globalAlpha=1;
}
/* while it warns, and what is left of the way while it runs */
function chargeLine(z,ox,oy){
 const m=z.mode;if(!z.path)return;if(m==='tell'||m==='aim')drawCharge(z.path,m==='tell'?CHARGE.hit:RUSH.hit,1-z.tt/z.T,z.tt<=.28,ox,oy);
 else if(m==='charge'||m==='rush')drawCharge(z.path.slice(Math.min(z.pi,z.path.length)),m==='charge'?CHARGE.hit:RUSH.hit,1,true,ox,oy);
}
