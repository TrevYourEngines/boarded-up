/* ===== 7b. Light and surface. Only pictures: nothing here is read by the rules, and none of it touches the dice. =====
   The light map is a quarter-size picture: a dim base color for the place, plus every lamp added on top. The room is multiplied by it.
   CFG.fx off keeps the colors but drops the moving shadows, the torch and the bloom, for older phones. */
const AMB=()=>MP.woods?[.84,1,1.22]:MP.tower?[.86,.96,1.24]:MP.deck?[.9,.98,1.18]:MP.lab?[.84,1.08,1.04]:MP.under?[.84,1.02,1.1]:MP.deep?[1.02,.92,1.04]:[.92,.96,1.12];
const LAMPC=()=>MP.bulb||'#ffdca8',pale=q=>{const n=parseInt(q.slice(1),16),m=v=>Math.round(v+(255-v)*.45);return'#'+((1<<24)|(m(n>>16)<<16)|(m(n>>8&255)<<8)|m(n&255)).toString(16).slice(1)};
/* the outline of what a lamp at x,y can reach, in quarter-size pixels. It runs a little into the wall, so wall faces catch the light */
function reach(q,x,y,r,X,Y){q.beginPath();for(let i=0;i<144;i++){const a=i*TAU/144,d=Math.min(r,ray(x,y,a,r)+19);q.lineTo((x+Math.cos(a)*d)/4-X,(y+Math.sin(a)*d)/4-Y)}q.closePath()}
/* one lamp with its shadows, drawn once */
function lampArt(x,y,r,col){const n=Math.ceil(r/2)+2,c=mkc(n,n),q=c.getContext('2d'),X=(x-r)/4,Y=(y-r)/4;reach(q,x,y,r,X,Y);q.clip();q.drawImage(tint(col),0,0,r/2,r/2);return c}
/* the torch beam: wedges laid over each other, so its sides are soft */
const BEAM=(()=>{const c=mkc(96,96),q=c.getContext('2d');q.translate(48,48);for(let i=0;i<9;i++){const w=.16+i*.055;q.save();q.beginPath();q.moveTo(-3,0);q.lineTo(60*Math.cos(w),-60*Math.sin(w));q.lineTo(60,0);q.lineTo(60*Math.cos(w),60*Math.sin(w));q.closePath();q.clip();q.globalAlpha=.14;q.drawImage(tint('#fff0cf'),-48,-48,96,96);q.restore()}return c})();
let beamA=0;
function torch(ox,oy){
 const p=S.p,x=p.x,y=p.y-6,m=S.muz>0,a=p.ang,f=MP.hide?1-(MP.mix||0):1/* it fades at sunrise */,lit=(q,X,Y,r,al)=>{lg.globalAlpha=al*f;lg.drawImage(tint(q),(X-ox-r)/4,(Y-oy-r)/4,r/2,r/2)};
 if(!CFG.fx){lit('#ffeed2',x,y,m?128:110,.9);return}
 beamA+=Math.atan2(Math.sin(a-beamA),Math.cos(a-beamA))*.22;
 lit('#ffe6c4',x,y,58,.3);
 lg.save();reach(lg,x,y,196,ox/4,oy/4);lg.clip();lit('#ffe9cc',x,y,118,.42);
 if(m)lit('#ffc27a',x+Math.cos(a)*22,y+Math.sin(a)*22,110,.34);
 lg.globalAlpha=.62*f;lg.translate((x-ox)/4,(y-oy)/4);lg.rotate(beamA);lg.drawImage(BEAM,-48,-48);lg.restore();
}
/* long shadows that point away from your torch, laid down before anyone is drawn */
const CAST=(()=>{const c=mkc(20,44),q=c.getContext('2d'),d=q.createLinearGradient(0,0,0,44);d.addColorStop(0,'rgba(4,4,12,.62)');d.addColorStop(1,'rgba(4,4,12,0)');q.fillStyle=d;q.beginPath();q.moveTo(5,0);q.lineTo(15,0);q.lineTo(20,44);q.lineTo(0,44);q.fill();return c})();
function castShadows(ox,oy){
 if(!CFG.fx)return;const p=S.p;
 for(const z of S.z){if(z.st!=='hunt'||z.under||z.dead||z.dip)continue;const dx=z.x-p.x,dy=z.y-p.y,d=hyp(dx,dy);if(d<14||d>165)continue;
  const b=z.k==='boss'?1.8:1,X=z.x-ox,Y=z.y-oy;if(X<-40||X>VW+40||Y<-40||Y>VH+40)continue;
  g.save();g.globalAlpha=Math.min(1,(165-d)/70);g.translate(X,Y-1);g.rotate(Math.atan2(dy,dx)-PI/2);g.drawImage(CAST,-9*b,0,18*b,(20+d*.16)*b);g.restore()}
 g.globalAlpha=1;
}
/* bright spots bleed a little into the air. Runs at quarter size, reusing the light map's canvas */
function bloom(){
 if(!CFG.fx)return;lg.setTransform(1,0,0,1,0,0);lg.globalAlpha=1;lg.globalCompositeOperation='copy';lg.imageSmoothingEnabled=true;lg.drawImage(wc,0,0,VW,VH,0,0,VW/4,VH/4);
 lg.globalCompositeOperation='multiply';lg.drawImage(lc,0,0);lg.drawImage(lc,0,0);
 g.globalCompositeOperation='lighter';g.globalAlpha=.3;g.imageSmoothingEnabled=true;g.drawImage(lc,0,0,lc.width*4,lc.height*4);g.imageSmoothingEnabled=false;g.globalAlpha=1;g.globalCompositeOperation='source-over';
}
/* shape for the characters: light from above, dark toward the feet. Done once per frame of art */
function form(c){const q=c.getContext('2d'),h=c.height,d=q.createLinearGradient(0,h*.1,0,h);d.addColorStop(0,'rgba(255,240,214,.2)');d.addColorStop(.42,'rgba(255,240,214,0)');d.addColorStop(.55,'rgba(10,8,34,0)');d.addColorStop(1,'rgba(10,8,34,.44)');q.globalCompositeOperation='source-atop';q.fillStyle=d;q.fillRect(0,0,c.width,h);q.globalCompositeOperation='source-over';return c}
/* splashes on the floor, a few shapes for each color and size */
const SPL={};
function splat(c,s,v){const k=c+s+'_'+v;if(SPL[k])return SPL[k];const w=s*3+4,h=s*2+4,o=mkc(w,h),q=o.getContext('2d'),r=seeded(v*91+s);q.fillStyle=c;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const u=(x-w/2)/(s*1.05),t=(y-h/2)/(s*.62),d=u*u+t*t;if(d<.55+r()*.5)q.fillRect(x,y,1,1);else if(d<2&&r()<.05)q.fillRect(x,y,1+(r()*2|0),1)}
 q.globalCompositeOperation='source-atop';q.fillStyle='rgba(255,190,170,.13)';for(let i=0;i<s;i++)q.fillRect(r()*w|0,h*.25+r()*h*.4|0,2,1);return SPL[k]=o}
/* soft shade where a floor meets something tall, heavier on the side away from the light above */
function softShade(g,solid,cut=[]){
 const n=mkc(COLS*3,ROWS*3),q=n.getContext('2d');q.fillStyle='#05040c';for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++)if(solid(x,y))q.fillRect(x*3,y*3,3,3);
 for(const s of cut){const a=s.h>0?0:2,b=s.t>0?0:2;if(s.fill)q.fillRect(s.x*3+a,s.y*3+b,1,1);if(s.step)q.clearRect(s.Vx*3+2-a,s.y*3+2-b,1,1)}
 g.imageSmoothingEnabled=true;g.globalAlpha=.4;g.drawImage(n,2,7,MW,MH);g.globalAlpha=.3;g.drawImage(n,-1,2,MW,MH);g.globalAlpha=1;g.imageSmoothingEnabled=false}
/* surface: every edge in the art is raised a little, with grain, stains and hairline cracks on top. One pass over the finished room */
function surface(c){
 const q=c.getContext('2d'),w=c.width,h=c.height,D=q.getImageData(0,0,w,h),d=D.data,r=seeded(5),L=new Uint8Array(w*h),N=new Float32Array(4096),B=new Float32Array(1024);
 for(let i=0;i<4096;i++)N[i]=(r()-.5)*.1;for(let i=0;i<1024;i++)B[i]=(r()-.5)*.24;
 for(let i=0,j=0;i<L.length;i++,j+=4)L[i]=(d[j]*3+d[j+1]*6+d[j+2])/10;
 for(let y=1;y<h-1;y++){const v=(y%736)/23,b=v|0,f=v-b;for(let x=1;x<w-1;x++){const i=y*w+x,j=i*4,u=(x%736)/23,a=u|0,e=u-a,A=(b&31)*32,Z=((b+1)&31)*32,a1=(a+1)&31;
  const m=(B[A+a]*(1-e)+B[A+a1]*e)*(1-f)+(B[Z+a]*(1-e)+B[Z+a1]*e)*f,k=1+m+N[(x*7+y*131+(x*y>>3))&4095],s=(L[i]*2-L[i-w-1]-L[i-w])*.2;
  d[j]=d[j]*k+s;d[j+1]=d[j+1]*k+s;d[j+2]=d[j+2]*k+s*.9}}
 q.putImageData(D,0,0);
 q.fillStyle='rgba(6,5,12,.34)';for(let n=COLS*ROWS/26|0;n--;){let x=r()*w,y=r()*h,a=r()*TAU;if(!isFloor(at(x/TS|0,y/TS|0)))continue;for(let i=9+r()*16|0;i--;){if(!isFloor(at(x/TS|0,y/TS|0)))break;q.fillRect(x|0,y|0,1,1);a+=(r()-.5)*1.1;x+=Math.cos(a);y+=Math.sin(a)}}
}
