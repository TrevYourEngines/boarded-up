/* ===== What stands beside the railway: on the station's sides, along the moving train and round the switchyard.
   The telegraph line is on the right all the way, the siding with its wagons on the left. Nothing here changes play, and the way to each window stays clear ===== */
const BALLAST=['#45413c','#28262a','#524d46'];
/* broken stone, with weeds where no train has run for a while */
const ballast=({R,r,X_},X,Y,wild=.5)=>{R(X,Y,TS,TS,'#34312e');for(let i=0;i<11;i++)R(X+(r()*21|0),Y+(r()*21|0),2+(r()*2|0),2,BALLAST[r()*3|0]);
 for(let i=0;i<7;i++){const x=X+odds(X+i,Y)*22|0,y=Y+3+odds(Y+i,X+7)*20|0,v=patchy(x,y,60,17);if(v<1-wild*.85)continue;const q=X_?'#c4d3e0':v>.75?'#4a6238':'#3a4c2e',h=2+odds(y,x)*4|0;R(x,y-h,1,h,q);R(x+2,y-h+1,1,h-1,shade(q,.8));R(x-2,y-h+2,1,h-2,shade(q,1.2));R(x-2,y-1,5,1,shade(q,.7))}return true};
/* grass that creeps over the edge of the stones. Y: the line between them, the grass lies below it */
const grassline=({R,X_},x,y,w)=>{for(let i=0;i<w;i+=2){const h=3+odds(x+i,y)*6|0;R(x+i,y-h,2,h+1,X_?'#b0c2d3':odds(i,y)<.5?'#22361f':'#2b4326')}};
/* an open wagon from above, heaped with coal */
function coalWagon({R,X_},x,y,w,h,c='#6a3a30'){
 R(x+3,y+3,w+2,h+2,'#0007');for(const a of[8,w-14]){R(x+a,y-5,6,h+10,'#0d0b10');R(x+a+1,y-4,4,h+8,'#8d969f')}R(x,y,w,h,'#0d0b10');R(x+1,y+1,w-2,h-2,c);R(x+1,y+1,1,h-2,shade(c,1.5));R(x+1,y+1,w-2,1,shade(c,1.5));R(x+4,y+4,w-8,h-8,'#0d0b10');
 for(let j=5;j<h-6;j+=3)for(let i=5;i<w-6;i+=3){const u=1-Math.abs(i-w/2)/(w/2),v=odds(x+i,y+j),q=X_&&u>.5&&v>.3?'#c4d3e0':v<.3?'#121116':v<.75?'#1e1d24':'#33323c';R(x+i,y+j,3,3,shade(q,.8+u*.6))}
 for(let j=18;j<h-8;j+=24){R(x,y+j,4,4,'#0d0b10');R(x+w-4,y+j,4,4,'#0d0b10');R(x+1,y+j+1,2,2,'#a87860');R(x+w-3,y+j+1,2,2,'#a87860')}
}
/* two posts and a beam where a siding ends */
const bufferStop=({R},x,y)=>{R(x-21,y+7,44,5,'#0006');for(const a of[-16,10]){R(x+a,y-8,7,18,'#0d0b10');R(x+a+1,y-7,5,16,'#5a4636')}R(x-21,y-4,42,10,'#0d0b10');for(let i=0;i<5;i++)R(x-20+i*8,y-3,8,8,i&1?'#e8e4d8':'#b03a2c');R(x-20,y-3,40,1,'#ffffff44')};
/* a signal: a ladder up its mast and one arm, lowered or not */
const semaphore=({R},x,y,go)=>{x|=0;R(x-4,y-2,18,4,'#0006');R(x-6,y-6,13,8,'#0d0b10');R(x-5,y-5,11,6,'#7a7e82');R(x-2,y-84,5,80,'#0d0b10');R(x-1,y-83,3,78,'#c8ccc8');R(x-1,y-83,1,78,'#eef0ea');for(let i=6;i<60;i+=6)R(x+3,y-i-4,4,1,'#6a7074');R(x+7,y-62,1,56,'#6a7074');R(x-3,y-89,7,6,'#0d0b10');R(x-2,y-88,5,4,'#b03a2c');
 for(let i=0;i<24;i++){const b=y-78+(go?i*.55|0:0);R(x-5-i,b-1,1,9,'#0d0b10');R(x-5-i,b,1,7,i>15&&i<19?'#f0ece0':'#c03a2c')}R(x+3,y-79,8,9,'#0d0b10');R(x+4,y-78,6,7,'#2a2e34');R(x+5,y-77,4,5,go?'#5dff8a':'#ff4a3a')};
const coalHeap=({R,X_},x,y,w)=>{const h=w*.55|0;underneath(R,x,y,w*.56,5);for(let j=0;j<h;j+=2){const s=w/2*Math.sqrt(1-((h-j)/h)**2)+odds(j,x)*3;for(let i=-s;i<s;i+=3){const v=odds(x+i|0,y+j),l=i<0?1.5:1;R(x+i|0,y-h+j,3,2,shade(X_&&j<h*.3?'#a8bccb':v<.25?'#101015':v<.7?'#1d1c23':'#3a3944',l))}}R(x+w*.3|0,y-h-6,2,h+4,'#8a6644');R(x+w*.3-2|0,y-4,6,7,'#0d0b10');R(x+w*.3-1|0,y-3,4,5,'#8a9298')};
/* old sleepers in a stack, end on */
const sleepers=({R},x,y,w)=>{R(x+2,y,w,5,'#0006');for(let j=0;j<3;j++)for(let i=j;i<(w/9|0);i++){const a=x+i*9-j*4,b=y-7-j*7;R(a,b,9,8,'#0d0b10');R(a+1,b+1,7,6,['#5f4834','#6b523c','#54402e'][(i+j)%3]);R(a+3,b+3,3,2,'#3a2a1e');R(a+1,b+1,7,1,'#8a6a4c')}};
/* a relay box, its door ajar */
const relay=({R},x,y)=>{R(x+2,y,20,4,'#0006');R(x,y-26,20,28,'#0d0b10');R(x+1,y-25,18,25,'#7d858e');R(x+1,y-25,18,3,'#a8b0b8');R(x+4,y-20,12,16,'#1a1d22');for(let i=0;i<4;i++)R(x+5,y-18+i*4,10,1,['#b03a2c','#c8a030','#3f7a5a','#5f98ac'][i]);R(x+16,y-21,5,18,'#0d0b10');R(x+17,y-20,3,16,'#8d959e')};
/* the telegraph line. P: the feet of its poles, from the nearest to the farthest. The wires run on past both ends */
const telegraph=(K,P)=>{for(const[x,y]of[...P].reverse())pole(K,x,y);const L=[[P[0][0],ROWS*TS+190],...P,[P[P.length-1][0],-60]];for(let i=1;i<L.length;i++){const[a,b]=L[i-1],[c,d]=L[i];for(const s of[-11,11])for(let y=d;y<b;y+=2){const k=(y-d)/(b-d);K.R(c+(a-c)*k+s+Math.sin(k*PI)*3|0,y-73,1,2,'#0a0c10')}}};
const streetLamp=({R},x,y)=>{R(x-5,y-1,14,4,'#0006');R(x-4,y-7,9,8,'#0d0b10');R(x-3,y-6,7,6,'#2f4a42');R(x-1,y-52,4,46,'#0d0b10');R(x,y-51,2,44,'#3f6258');R(x-6,y-64,14,14,'#0d0b10');R(x-5,y-63,12,3,'#3f6258');R(x-4,y-60,10,8,'#ffd98a');R(x-2,y-59,4,5,'#fff6d8')};
/* a taxi at the kerb, side on, its door open and nobody in it */
function taxi({R,X_},x,y){const w=92,c='#c8982c',I='#0d0b10';R(x+3,y+31,w,6,'#0006');for(const a of[13,63]){R(x+a,y+20,17,15,I);R(x+a+2,y+22,13,11,'#24262b');R(x+a+5,y+25,7,5,'#8a9298')}
 R(x+22,y-1,44,16,I);R(x+23,y,42,14,X_?'#e4eef5':c);R(x+23,y,42,1,'#f0cc6a');R(x+26,y+4,16,9,'#22303a');R(x+45,y+4,17,9,'#22303a');R(x+28,y+5,5,3,'#6f8a9a');R(x,y+12,w,14,I);R(x+1,y+13,w-2,11,c);R(x+1,y+13,w-2,1,'#f0cc6a');R(x+1,y+22,w-2,2,shade(c,.6));for(let i=0;i<14;i++)R(x+20+i*4,y+17+i%2*2,4,2,i&1?'#1a1a20':'#f0ece0');
 R(x+37,y-6,15,6,I);R(x+38,y-5,13,4,'#ffe9a0');R(x+41,y-4,7,1,'#8a6a1c');R(x+1,y+15,3,4,'#ff6a4a');R(x+w-4,y+15,3,4,'#ffe9a0');R(x+44,y+12,3,18,I);R(x+45,y+13,13,16,I);R(x+46,y+14,11,13,shade(c,.8));R(x+48,y+15,7,5,'#22303a')}
const postbox=({R},x,y)=>{R(x+1,y-1,17,4,'#0006');R(x,y-29,15,30,'#0d0b10');R(x-1,y-27,17,6,'#0d0b10');R(x+1,y-28,13,28,'#a83a34');R(x,y-26,15,4,'#c04a40');R(x+1,y-28,3,28,'#c85a4e');R(x+3,y-19,9,3,'#0d0b10');R(x+4,y-14,7,6,'#e4d8b4');R(x+1,y-4,13,3,'#1a1a20')};
/* a fence of iron rails between the yard and the grass */
const railFence=({R},x,y,w)=>{R(x,y+2,w,3,'#0005');for(const b of[-15,-4]){R(x,y+b,w,3,'#0d0b10');R(x,y+b+1,w,1,'#7a848c')}for(let a=x+3;a<x+w;a+=7){R(a-1,y-20,4,22,'#0d0b10');R(a,y-19,2,20,'#59636b');R(a,y-19,1,20,'#8a949c')}};
/* around the station. Its yard is on both sides of the platform, grass beside the hall, the street in front */
function stationSide(K){
 trackUp(K,23,0,18.6,14,20);coalWagon(K,3,-30,40,92,'#4a5a62');coalWagon(K,3,216,40,96);bufferStop(K,23,447);relay(K,50,132);
 semaphore(K,556,140,1);coalHeap(K,578,292,40);sleepers(K,556,312,34);telegraph(K,[[586,452],[586,222]]);
 for(const x of[0,552])grassline(K,x,458,48);railFence(K,0,478,70);railFence(K,530,478,70);postbox(K,496,725);shrub(K,18,596,30);shrub(K,584,598,30);shrub(K,48,690,30);shrub(K,562,690,30);
 streetLamp(K,14,718);streetLamp(K,588,718);taxi(K,60,703);
}
/* around the switchyard. Its tracks stay empty, because wagons run down them */
function yardSide(K){
 for(const x of[228,348])relay(K,x-10,x<300?546:62);semaphore(K,372,78);semaphore(K,452,76,1);sleepers(K,322,546,48);
 coalHeap(K,502,280,38);sleepers(K,486,402,36);telegraph(K,[[510,546],[510,160]]);coalHeap(K,504,498,30);shrub(K,498,34,26);
}
