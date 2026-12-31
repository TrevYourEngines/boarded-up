/* ===== 7c. Things that move by themselves: fires, fans, lights on machines, water.
   The room is one finished picture, so a thing that moves is drawn over its place in that picture, and only while you can see it.
   Only pictures, worked out from the clock: nothing here is read by the rules, and none of it touches the dice.
   STIRS holds one function for each kind of furniture. It draws from the thing's own top left corner, so a mirrored floor works too.
   Keep it calm: small, slow, and at the thing itself. What moves fast on screen should be what can hurt you.
   A device set to reduce motion gets slow fires, and fans and lights that stand still ===== */
const REDUCE=matchMedia('(prefers-reduced-motion:reduce)');
/* a flame, eight pictures that repeat: three tongues that sway, dark outside and pale at the heart */
const FLAMES={},flameAt=(w,h,f)=>{const k=w+'x'+h;return(FLAMES[k]||(FLAMES[k]=Array.from({length:8},(_,n)=>{const W=w+6,H=Math.ceil(h*1.25),c=mkc(W,H),q=c.getContext('2d'),u=n*TAU/8;
 for(const[col,s,l]of[['#c8401a',1,1],['#ff8a2a',.68,.8],['#ffdc7a',.36,.55]])for(const[o,t,b,p]of[[-.27,.62,.3,2.1],[.27,.7,.3,4.2],[0,1,.46,0]]){const T=h*t*l*(1+.2*Math.sin(u+p));
  for(let y=0;y<T;y++){const v=y/T,r=w*b*s*Math.pow(1-v,.75)*(.75+.7*v),x=W/2+w*o*(1-v*.5)+Math.sin(v*3.4-u+p)*v*w*.13;q.fillStyle=col;q.fillRect(Math.round(x-r),H-1-y,Math.max(1,Math.round(r*2)),1)}}
 return c})))[f&7]};
/* the middle of its foot at x,y */
const blaze=(x,y,w,h,t,i=0)=>{const c=flameAt(w,h,(t*11+i*3)|0);g.drawImage(c,Math.round(x-c.width/2),Math.round(y-c.height))};
/* how bright a fire burns right now, 0 to 1 */
const flicker=(t,i)=>.5+.28*Math.sin(t*6.1+i*2.3)+.22*Math.sin(t*10.7+i*5.1);
/* a few pale puffs that rise and thin out */
const puffs=(x,y,n,up,t,q,a)=>{g.fillStyle=q;for(let i=0;i<n;i++){const k=(t*.45+i/n)%1,s=2+(k*4|0);g.globalAlpha=a*Math.sin(k*PI);g.fillRect(x+Math.sin(k*5+i*2)*3-(s>>1)|0,y-k*up|0,s,s)}g.globalAlpha=1};
const FANS=[],fanAt=f=>FANS[f]||(FANS[f]=(()=>{const q=brush(28,26),c=14,m=13;q.ball(c,m,13,12,'#14171c',{ink:0,flat:1});for(let i=0;i<5;i++){const u=(i+f/6)*TAU/5;q.limb([[c+Math.cos(u)*3,m+Math.sin(u)*3,1.6],[c+Math.cos(u+.35)*10,m+Math.sin(u+.35)*9,2.8]],'#4a525c')}
 for(const r of[5,9])q.arc(c,m,r,r*.92,0,TAU,'#8a949c');for(let i=0;i<4;i++){const u=i*PI/4;q.line(c-Math.cos(u)*12,m-Math.sin(u)*11,c+Math.cos(u)*12,m+Math.sin(u)*11,'#7a848c')}q.ball(c,m,3,2.8,'#a8b0b8');return q.done()})());
const beacon=t=>{const k=(t*.45)%1;return k<.3?Math.sin(k/.3*PI):0};
const led=(R,x,y,w,h,on,q)=>R(x,y,w,h,on?q:shade(q,.28));
/* R paints a box, w and h are its size, t the clock, i tells two of a kind apart, on is whether there is power, calm asks for less motion */
const STIRS={
 hearth({t,i,calm}){blaze(24,29,19,25,t,i);if(calm)return;for(let k=0;k<4;k++){const q=(t*.42+k*.27)%1;g.globalAlpha=1-q;g.fillStyle=k&1?'#ffd86b':'#ff8a2a';g.fillRect(24+Math.sin(k*4+q*5)*(4+q*6)|0,6-q*30|0,1,1)}g.globalAlpha=1},
 stove({R,t,i}){R(6,5,12,9,'#3a120a');blaze(9,14,6,6,t,i);blaze(15,14,6,7,t,i+1);R(11,5,1,9,'#1c1a20')},
 boiler({R,w,t,i,calm}){const m=w/2;R(m-12,69,24,14,'#2a100a');for(let k=0;k<3;k++)blaze(m-8+k*8,83,8,9,t,i+k);for(let k=0;k<4;k++)R(m-10+k*6,69,2,14,'#241a18');if(!calm&&(t+i*2)%7<1.6)puffs(m+22,9,3,14,t*1.6,'#dfe6ea',.3)},
 galley({R,Y,t,calm}){if((Y/TS)%3===0||calm)return;puffs(13,-3,3,15,t,'#dfe6ea',.24)},
 range({w,t,calm}){if(!calm)for(let a=0;a<w/24;a+=3)puffs(a*24+11,-7,3,13,t+a,'#dfe6ea',.22)},
 cooler({w,t,on,calm}){if(on&&!calm)for(const c of[w/4+.5,w*3/4])g.drawImage(fanAt((t*20+c|0)%6),Math.round(c)-14,-5)},
 servers({R,w,h,X,t,calm}){if(calm)return;const n=Math.round((h-4)/23);for(let j=0;j<n;j++){const y=-12+j*23,l=j===n-1?h-5-j*23:22;for(const s of[0,1])for(let k=0;k<(l-4)/4;k++){const u=k*7+j*13+s*5+X/24*3;if(Math.sin(t*(1.1+u%5*.5)+u)>.45)R((s?w-4:2),y+2+k*4,2,2,'#1a1d24')}}},
 cube({R,w,X,Y,t}){if(!(((X/TS>>2)+(Y/TS>>2))%2))return;for(let k=0;k<w/24;k++)if((X/TS+k)%3===0){R(k*24+7,-2,1+(t*4+k*3|0)%9,1,'#c8f0f4')}},
 console2({R,w,t,calm}){for(let k=0;k<w/24;k++){const a=k*24;R(a+4,-10,16,11,'#10302a');for(let x=0;x<15;x++){const q=wrap(x-(calm?0:t*7)+k*5,15),y=q>5&&q<7?-6:q>=7&&q<8?4:0;R(a+5+x,-4+y/2|0,1,y?2:1,'#5dffb0')}if(!calm){led(R,a+4,7,3,3,Math.sin(t*2+k)>-.2,'#c8302c');led(R,a+16,7,3,3,Math.sin(t*3.1+k*2)>-.5,'#5dff8a')}}},
 pump({R,t,calm}){if(MP.lab&&!calm)for(const a of[4,26]){R(a+7,4,6,19,'#1f6a4c');for(let k=0;k<4;k++){const q=(t*.3+k*.25+a*.02)%1;R(a+7+(k&1)*3+(Math.sin(q*9)>0?1:0),21-q*17|0,2,2,'#bff6d0')}}},
 mast({R,w,t,calm}){led(R,(w/2|0)-2,-75,5,4,calm||beacon(t)>.35,'#ff4a3a')},
 taste({R,t}){const k=(t*9|0)&3;R(37,2,2,4,'#94603a');R(37,3-(k===1?2:k===3?0:1),2,3+(k===1?2:k===3?0:1),'#ffc85a');R(37,4,1,2,'#fff2c0')},
 pool({w,h,t}){g.fillStyle='#8fd0d8';for(let k=0;k<9;k++){const q=(t*.22+k*.37)%1;g.globalAlpha=.5*Math.sin(q*PI);g.fillRect(12+(k*29)%(w-34)+q*6|0,15+(k*17)%(h-28),5+k%4*2,1)}g.globalAlpha=1},
 /* water from the storm pipe, out of its mouth and along to the creek */
 culvert({w,t}){for(let k=0;k<7;k++){const q=(t*.35+k*.143)%1,x=w+6+q*44;g.globalAlpha=.75*Math.sin(q*PI);g.fillStyle=k&1?'#8fc4cc':'#4f8a96';g.fillRect(x|0,24+k*5%8+Math.sin(x*.16)*2|0,6,1)}g.fillStyle='#cfe8ec';for(let k=0;k<4;k++){const q=(t*1.3+k*.25)%1;g.globalAlpha=.7*(1-q);g.fillRect(w+4+q*7|0,24+k*3%8,2,1)}g.globalAlpha=1},
 /* the hideout: its cooker, the generator once it runs, and the candle on the table until then */
 cooker({R,t}){R(3,0,18,11,'#3a120a');blaze(8,11,7,8,t);blaze(16,11,7,7,t,1)},
 genset({R,t,calm}){const on=S.camp&&S.camp.light>0;led(R,15,33,3,3,on,'#5dff8a');R(7,32,6,6,'#e8e2cf');R(on?10+(Math.sin(t*9)>.3?1:0):8,on?32:34,1,3,'#c8302c');if(on&&!calm)puffs(45,-8,4,22,t*1.4,'#8a8f98',.34)},
 candle({R,t}){if(S.camp&&S.camp.light)return;const k=(t*9|0)&3;R(0,-4-(k===1?1:0),2,4+(k===1?1:0),'#ffc85a');R(0,-2,1,2,'#fff2c0')}};
/* the creek runs. Which pixels are open water is read once from the finished room, so the current goes round rocks and under bridges and boats.
   Each creek keeps a mask of its water, and the spots where water meets something, for foam */
let CREEKOF=null,CREEKS=[],FLOWC=null;
function findCreeks(c){CREEKOF=c;CREEKS=(MP.creek||[]).map(([x,w,a,b])=>{const X0=(x*TS|0)-14,W=(w*TS|0)+28,y0=Math.max(0,a*TS|0),y1=Math.min(MH,b*TS|0),H=y1-y0,m=mkc(W,H),q=m.getContext('2d',{willReadFrequently:true});if(MP.flip){q.translate(W,0);q.scale(-1,1)}q.drawImage(c,MP.flip?MW-X0-W:X0,y0,W,H,0,0,W,H);
 const I=q.getImageData(0,0,W,H),d=I.data,on=new Uint8Array(W*H),foam=[];
 for(let v=0;v<H;v++){const lo=15+creekAt(v+y0)+bankAt(v+y0,0),hi=W-15+creekAt(v+y0)+bankAt(v+y0,1);for(let u=0;u<W;u++){const k=v*W+u,o=k*4;on[k]=u>lo&&u<hi&&u+X0<MW&&d[o+2]>d[o]+15?1:0;d[o]=d[o+1]=d[o+2]=255;d[o+3]=on[k]*255}}
 for(let v=2;v<H-2;v+=3)for(let u=3;u<W-3;u++){const k=v*W+u;if(!on[k])continue;const l=!on[k-1]&&on[k+1]&&on[k+3],e=!on[k+1]&&on[k-1]&&on[k-3];if(l||e)foam.push([u+X0,v+y0,l?1:-1,odds(u,v)])}
 q.setTransform(1,0,0,1,0,0);q.putImageData(I,0,0);return{X0,W,y0,y1,H,m,foam}})}
function drawCreeks(oy,t){
 for(const C of CREEKS){const top=Math.max(C.y0,oy|0),h=Math.min(C.y1,(oy|0)+VH+1)-top;if(h<=0)continue;
  if(!FLOWC||FLOWC.width<C.W||FLOWC.height<h)FLOWC=mkc(Math.max(C.W,FLOWC?FLOWC.width:0),Math.max(h,VH+1));const q=FLOWC.getContext('2d');q.globalCompositeOperation='source-over';q.globalAlpha=1;q.clearRect(0,0,FLOWC.width,FLOWC.height);
  /* bent ripples ride the current, quicker in the middle than along the banks */
  const P=C.H+30,n=C.H/5|0,wide=C.W-30;for(let k=0;k<n;k++){const u=odds(k,1),v=odds(k,2),y=((v*P+t*(26-Math.abs(u-.5)*30))%P+C.y0-15)|0;if(y<top-3||y>top+h)continue;const l=3+odds(k,3)*7|0,x=15+creekAt(y)+u*wide-(l>>1)|0,s=y-top,big=k%3;q.globalAlpha=big?.34+v*.3:.5;q.fillStyle=big===1?'#10303f':big?'#4f8f98':'#a9d8dc';q.fillRect(x,s,l,1);q.fillRect(x-2,s-1,2,1);q.fillRect(x+l,s-1,2,1);if(l>7){q.fillRect(x-3,s-2,1,1);q.fillRect(x+l+2,s-2,1,1)}}
  q.globalAlpha=1;q.globalCompositeOperation='destination-in';q.drawImage(C.m,0,top-C.y0,C.W,h,0,0,C.W,h);g.drawImage(FLOWC,0,0,C.W,h,C.X0,top,C.W,h);
  /* foam laps along the banks and round whatever stands in the water */
  g.fillStyle='#cfe6e4';for(const[x,y,s,r]of C.foam){if(y<top||y>=top+h)continue;const k=Math.sin(t*(1.6+r)+r*40+y*.09);if(k<-.1)continue;const l=1+(k+r)*2|0;g.globalAlpha=.22+.4*k*r;g.fillRect(s>0?x:x-l+1,y,l,1)}}
 g.globalAlpha=1}
function drawMoving(ox,oy,on){
 const calm=REDUCE.matches,t=calm?S.t*.2:S.t,c=bg(on?1:0),seen=MP.flip?MW-ox-VW:ox;if(CREEKOF!==c)findCreeks(c);g.save();if(MP.flip){g.translate(MW-ox,-oy);g.scale(-1,1)}else g.translate(-ox,-oy);
 if(CREEKS.length)drawCreeks(oy,t);let i=0;
 for(const[k,x,y,w,h]of[...MP.f||[],...MP.live||[]]){i++;const f=STIRS[k],X=x*TS,Y=y*TS;if(!f||X>seen+VW+8||X+w*TS<seen-8||Y>oy+VH+80||Y+h*TS<oy-8)continue;
  g.save();g.translate(X|0,Y|0);f({R:(a,b,l,n,q)=>{g.fillStyle=q;g.fillRect(a,b,l,n)},w:w*TS,h:h*TS,X,Y,t,i,on,calm});g.restore()}
 g.restore();g.globalAlpha=1}
/* fire throws a light that comes and goes. L adds to the light map */
const FIRELIGHT={'#ff9a3a':1,'#ff7a2a':1,'#ff8a2a':1,'#ffa84a':1};
function fireLight(cut){if(REDUCE.matches)return;let i=0;const f=MP.hide?1-(MP.mix||0):1;for(const[q,x,y,r,a]of MP.glows)if(FIRELIGHT[q]){i++;cut(x*TS,y*TS,r*1.4,Math.min(.4,a*.9)*flicker(S.t,i)*f,q)}}
