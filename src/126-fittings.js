/* ===== What machines are joined to: pipes, cables and coal on the floor. All flat, so nobody trips over it =====
   A run goes through its corners, given in tiles. Start it at a wall and end it at the machine */
function pipeRun({R},l,col='#7a6a5a',w=8){
 const h=w>>1,seg=[];for(let i=1;i<l.length;i++){const[a,b]=l[i-1],[c,d]=l[i];seg.push([Math.min(a,c)*TS|0,Math.min(b,d)*TS|0,Math.abs(a-c)*TS|0,Math.abs(b-d)*TS|0])}
 for(const[x,y,a,b]of seg)R(x-h+2,y-h+3,a+w,b+w,'#0005');for(const[x,y,a,b]of seg)R(x-h-1,y-h-1,a+w+2,b+w+2,'#0d0b10');
 for(const[x,y,a,b]of seg){R(x-h,y-h,a+w,b+w,col);if(b)R(x-h+1,y-h,2,b+w,shade(col,1.45)),R(x+h-2,y-h,2,b+w,shade(col,.7));else R(x-h,y-h+1,a+w,2,shade(col,1.45)),R(x-h,y+h-2,a+w,2,shade(col,.7))}
 /* collars where lengths meet, and at every corner */
 const ring=(x,y,up)=>{const[u,v]=up?[w+4,5]:[5,w+4];R(x-(u>>1)-1,y-(v>>1)-1,u+2,v+2,'#0d0b10');R(x-(u>>1),y-(v>>1),u,v,shade(col,1.15));R(x-(u>>1),y-(v>>1),u,1,shade(col,1.7))};
 for(const[x,y,a,b]of seg)for(let k=30;k<a+b-12;k+=44)b?ring(x,y+k,true):ring(x+k,y,false);
 l.slice(1,-1).forEach(([a,b])=>{const x=a*TS|0,y=b*TS|0,s=w+4;R(x-(s>>1)-1,y-(s>>1)-1,s+2,s+2,'#0d0b10');R(x-(s>>1),y-(s>>1),s,s,shade(col,1.1));R(x-(s>>1),y-(s>>1),s,1,shade(col,1.7))});
 const[a,b]=l[0],[c,d]=l[1];ring(a*TS+(a===c?0:Math.sign(c-a)*3)|0,b*TS+(a===c?Math.sign(d-b)*3:0)|0,a===c);
}
/* hot and cold side by side */
const plumb=(K,x,a,b)=>{pipeRun(K,[[x-.18,a],[x-.18,b]],'#a8684a',4);pipeRun(K,[[x+.22,a],[x+.22,b]],'#6a8494',4)};
/* a bundle of cables, taped down now and then */
function wires({R},l){
 for(const[o,q]of[[-3,'#2a2c33'],[0,'#3a4a5c'],[3,'#23252b']])for(let i=1;i<l.length;i++){const[a,b]=l[i-1],[c,d]=l[i],x=Math.min(a,c)*TS+o|0,y=Math.min(b,d)*TS+o|0,w=Math.abs(a-c)*TS|0,h=Math.abs(b-d)*TS|0;R(x-1,y-1,w+3,h+3,'#0d0b10');R(x,y,w+1,h+1,q)}
 for(let i=1;i<l.length;i++){const[a,b]=l[i-1],[c,d]=l[i],n=(Math.abs(a-c)+Math.abs(b-d))*TS;for(let k=16;k<n-8;k+=38){const x=(Math.min(a,c))*TS|0,y=Math.min(b,d)*TS|0;b===d?R(x+k,y-6,5,13,'#b8a03a'):R(x-6,y+k,13,5,'#b8a03a')}}
}
/* coal, deep in the corner at x,y and thinner away from it. s: which way the room goes from there */
function coal({R,r},x,y,w,h,s=1){for(let i=0;i<w*h*34;i++){const u=r()*r(),v=r()*r(),a=u*w*TS,b=v*h*TS,z=2+(r()*4|0);const X=x*TS+s*a|0,Y=y*TS+b|0;R(X,Y,z+1,z,'#0c0b0e');R(X,Y,z,1,r()<.4?'#4a4850':'#26242a')}}
/* a straight railway line up the map. x: its middle, G: half the gauge, E: half a sleeper, all in pixels; a, b: first and last row */
function trackUp({R},x,a,b,G,E){
 const n=(i,k)=>((i*73+k*37)%101+101)%101;R(x-E-5,a*TS,E*2+10,(b-a)*TS,'#2d2a27');
 for(let y=a*TS;y<b*TS;y+=4)for(let k=0;k<E/6;k++){const q=n(y,k);if(q<62)R(x-E-4+n(y+9,k*3)*(E*2+4)/101|0,y+q%4,2+q%2,2,['#4a4540','#1f1d1c','#5a544c'][q%3])}
 for(let y=a*TS+2;y<b*TS;y+=12){const q=['#57402e','#4e3929','#5f4834'][n(y,1)%3],e=E-n(y,5)%3;R(x-e-1,y,e*2+2,8,'#15110d');R(x-e,y+1,e*2,6,q);R(x-e,y+1,e*2,1,shade(q,1.35));if(n(y,7)<40)R(x-e+n(y,8)%e,y+4,9,1,shade(q,.65));for(const s of[-G,G])R(x+s-4,y+2,8,4,'#26262a')}
 for(const s of[-G,G]){R(x+s-2,a*TS,5,(b-a)*TS,'#0d0b10');R(x+s-1,a*TS,3,(b-a)*TS,'#6f665c');R(x+s-1,a*TS,1,(b-a)*TS,'#b4aca0')}
}
/* the tunnel a zombie dug to reach a hole in a cellar wall: ragged, wider at the far end, held up by a few timbers */
function burrow({R},w){
 const v=w.nx!==0,sx=-w.nx,sy=-w.ny,k=w.x*31+w.y*17,wob=i=>Math.sin(i*.5+k)*2.2+Math.sin(i*.19+k*2)*3.4,X=w.cx+sx*12,Y=w.cy+sy*12;
 const wide=i=>i<30?10+i*.62:28.6*Math.sqrt(Math.max(0,1-((i-30)/25)**2)),row=(i,h,g,q)=>{if(h>0)v?R(X+sx*i-(sx<0?1:0)|0,Y-h|0,1,h+g|0,q):R(X-h|0,Y+sy*i-(sy<0?1:0)|0,h+g|0,1,q)};
 for(const[o,q]of[[4,'#0a090b'],[1,'#1d1510'],[-2,'#2c2119'],[-9,'#35281e']])for(let i=0;i<56;i++)row(i,wide(i)+o+wob(i),wide(i)+o+wob(i+40),q);
 for(let i=0;i<26;i++){const d=4+(i*29+k)%46,h=wide(d)-5,s=((i*47+k*3)%101/50-1)*h|0,z=2+i%3;v?R(X+sx*d|0,Y+s|0,z+1,z,['#4a3a2b','#1a120d','#57493a'][i%3]):R(X+s|0,Y+sy*d|0,z+1,z,['#4a3a2b','#1a120d','#57493a'][i%3])}
 for(const d of[9,33]){const h=wide(d)+3|0,a=v?X+sx*d-3|0:X-h,b=v?Y-h:Y+sy*d-3|0,W=v?6:h*2,H=v?h*2:6;R(a+2,b+3,W,H,'#0007');R(a,b,W,H,'#0d0b10');R(a+1,b+1,W-2,H-2,'#5f4630');R(a+1,b+1,v?1:W-2,v?H-2:1,'#86664a');for(const e of[0,1]){const u=v?a-1:e?a+W-6:a-2,t=v?(e?b+H-6:b-2):b-1;R(u,t,8,8,'#0d0b10');R(u+1,t+1,6,6,'#7a5c40')}}
}
