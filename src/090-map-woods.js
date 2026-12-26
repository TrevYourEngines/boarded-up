/* ===== The woods, floors 11 to 15. Clearings instead of rooms: a fence where a wall would be, and forest behind it. =====
   hut: which rooms are indoors and keep plain walls. path: which are trodden dirt. */
const GRASS=['#2a3a26','#2d3e28','#273622'],SNOW=['#b4c5d4','#aebfd0','#bccbd8'];
const turf=({R,pick,r,X_},X,Y,dim=1)=>{R(X,Y,TS,TS,shade(pick(X_?SNOW:GRASS),dim));for(let i=0;i<7;i++){const a=X+(r()*22|0),b=Y+(r()*20|0);R(a,b,1,3,shade(X_?'#d6e2ea':'#46603a',dim));R(a+1,b+1,1,2,shade(X_?'#9fb2c4':'#1e2c1c',dim))}if(!X_&&r()<.12){const a=X+(r()*18|0),b=Y+(r()*18|0);R(a,b,2,2,shade(pick(['#c9b04a','#b86a4a','#d8d8e0']),dim))}};
const dirtway=(K,X,Y)=>{const{R,pick,r,X_}=K;R(X,Y,TS,TS,pick(X_?['#8f9aa4','#98a3ac','#8a95a0']:['#4a3b2a','#503f2d','#453726']));for(let i=0;i<6;i++)R(X+(r()*21|0),Y+(r()*21|0),3,1,pick(X_?['#b4c5d4','#74808a']:['#5f4c37','#382c1f']));if(r()<.25)R(X+(r()*18|0),Y+(r()*18|0),4,3,'#6a665e')};
/* a pine, its foot at x,y. tall is false where a full-grown one would hide a gap in the fence behind it */
const pine=({R,r,X_},x,y,n,tall)=>{const h=(tall?62:28)+r()*(tall?34:14)|0,q=n?'#13221a':'#182c20';R(x-10,y-3,22,6,'#0006');R(x-2,y-8,5,9,'#2c2018');for(let k=0;k<4;k++){const w=(tall?19:13)-k*(tall?4:3),t=y-8-k*(h/4)|0;for(let i=0;i<h/3;i++){const s=Math.max(1,w-i*w/(h/3)|0);R(x-s,t-i,s*2+1,1,i<2?shade(q,.65):i%4===1?shade(q,1.3):q);if(X_&&i>h/6)R(x-s,t-i,s,1,'#7f97ac')}}};
const fence=({R,r},X,Y,x,y)=>{
 const F=(a,b)=>isFloor(at(a,b))||'oO'.includes(at(a,b)),run=F(x,y+1)||F(x,y-1),side=F(x-1,y)||F(x+1,y),q='#5f4a34',l='#86694a';
 if(run){const b=F(x,y+1)?Y+4:Y+2;R(X,b+18,TS,3,'#0006');for(const a of[6,12]){R(X,b+a-1,TS,5,'#17110c');R(X,b+a,TS,3,q);R(X,b+a,TS,1,l)}for(const a of[2,14]){R(X+a-1,b-1,7,20,'#17110c');R(X+a,b,5,18,q);R(X+a,b,1,18,l);R(X+a+1,b-2,3,2,l)}}
 else if(side){R(X+8,Y,9,TS,'#0004');R(X+8,Y,6,TS,'#17110c');R(X+9,Y,4,TS,q);R(X+9,Y,1,TS,l);for(const a of[1,13]){R(X+7,Y+a-1,8,10,'#17110c');R(X+8,Y+a,6,7,q);R(X+8,Y+a,6,2,l)}}
 else{R(X+7,Y+4,9,17,'#17110c');R(X+8,Y+5,7,14,q);R(X+8,Y+5,7,2,l)}
};
Object.assign(FURN,{
 tent({R,X_},X,Y,w,h){const q=X>10*TS?['#3f6a5a','#5a8a76','#28463b']:['#a8602c','#c97f42','#6f3d1a'];R(X+2,Y+h-4,w,7,'#0006');for(let i=0;i<h;i++){const s=8+i*(w/2-8)/h|0;R(X+w/2-s-1,Y-6+i,s*2+2,1,'#0d0b10');R(X+w/2-s,Y-6+i,s,1,q[i%9===8?2:1]);R(X+w/2,Y-6+i,s,1,q[i%9===8?2:0])}for(let i=0;i<24;i++){const s=1+i*.42|0;R(X+w/2-s,Y+h-30+i,s*2,1,'#120d10')}if(X_)R(X+w/2-10,Y-6,20,4,'#dfeaf3');R(X,Y+h-3,3,5,'#8a8f98');R(X+w-3,Y+h-3,3,5,'#8a8f98')},
 hearth({R},X,Y,w,h){R(X+3,Y+h-6,w-4,8,'#0006');for(let i=0;i<10;i++){const u=i*Math.PI/5,a=X+w/2+Math.cos(u)*18-5|0,b=Y+h/2+Math.sin(u)*14-4|0;R(a,b,11,9,'#0d0b10');R(a+1,b+1,9,7,i&1?'#6a6e76':'#7c818a');R(a+1,b+1,9,2,'#9aa0a8')}R(X+12,Y+14,24,18,'#1a1412');R(X+13,Y+24,22,4,'#4a2f1e');R(X+18,Y+16,5,14,'#5f3c26');for(const[a,b,s,q]of[[15,12,8,'#c8401a'],[22,6,9,'#ff8a2a'],[29,13,6,'#c8401a'],[21,14,7,'#ffd86b']])R(X+a,Y+b,s,30-b,q)},
 log({R},X,Y,w,h){R(X+2,Y+h-3,w,5,'#0006');R(X,Y+4,w,h-7,'#0d0b10');R(X+1,Y+5,w-2,h-9,'#5a412c');R(X+1,Y+5,w-2,3,'#7a5a3e');for(let i=0;i<w/14;i++)R(X+6+i*14,Y+10+i%2*4,7,1,'#3a291b');R(X+w-9,Y+5,8,h-9,'#b08a5a');R(X+w-7,Y+8,4,h-15,'#8a6640');R(X+8,Y+3,9,3,'#4a6a3a')},
 bench({R,B},X,Y,w,h){R(X+4,Y+h-3,w-6,5,'#0005');for(const a of[1,h-11]){R(X+2,Y+a,w-4,9,'#0d0b10');R(X+3,Y+a+1,w-6,6,'#6f5238')}B(X,Y+11,w,h-24,'#8f6a46');for(let i=0;i<3;i++)R(X+2,Y+15+i*6,w-4,1,'#5f452c');R(X+12,Y+15,10,7,'#c8302c');R(X+44,Y+17,7,7,'#e8e2cf')},
 rock({R,X_},X,Y,w,h){R(X+3,Y+h-5,w-2,8,'#0006');for(let i=0;i<h+4;i++){const s=Math.pow(Math.sin((i+4)/(h+9)*PI),.45)*(w/2-1)|0;R(X+w/2-s-1,Y-6+i,s*2+2,1,'#0d0b10');R(X+w/2-s,Y-6+i,s*2,1,i<9?X_?'#dfeaf3':'#8a8f96':i<22?'#6a6e76':'#4c5058');if(i>6&&i%8<2)R(X+w/2-s+5,Y-6+i,s,1,'#565a62')}R(X+8,Y+h-14,12,6,'#46603a');R(X+w-19,Y+h-20,8,4,'#46603a')},
 oak({R,r,X_},X,Y,w,h){R(X-4,Y+h-8,w+10,11,'#0006');R(X+14,Y-7,21,h+5,'#0d0b10');R(X+15,Y-7,19,h+3,'#4a3526');R(X+15,Y-7,4,h+3,'#6a4e38');R(X+7,Y+h-9,10,6,'#4a3526');R(X+32,Y+h-9,9,6,'#3a281c');R(X+21,Y+18,7,9,'#1a120e');/* bark, roots and the first boughs. The crown is drawn over people: drawCrowns() */for(let i=0;i<4;i++)R(X+20+i*4,Y-4+i%2*9,1,14,'#2c1e14')},
 truck({R,B},X,Y,w,h){R(X+3,Y+h-3,w-3,8,'#0006');R(X-1,Y+12,5,16,'#0d0b10');R(X+w-4,Y+12,5,16,'#0d0b10');R(X-1,Y+h-30,5,16,'#0d0b10');R(X+w-4,Y+h-30,5,16,'#0d0b10');B(X+1,Y-6,w-2,h+4,'#4f6a4a');R(X+5,Y+18,w-10,13,'#1a2a30');R(X+7,Y+20,10,4,'#5f7a86');R(X+5,Y+32,w-10,13,'#5f7a58');R(X+5,Y+50,w-10,h-60,'#2a3328');for(let i=0;i<3;i++)R(X+7,Y+54+i*9,w-14,1,'#3f4c3c');R(X+4,Y-4,8,4,'#ffe9a0');R(X+w-12,Y-4,8,4,'#ffe9a0');R(X+16,Y+36,16,5,'#d8b03a')},
 canoe({R},X,Y,w,h){R(X+3,Y+h-3,w-4,5,'#0006');for(let i=0;i<20;i++){const s=Math.sin((i+2)/24*PI)*w/2|0;R(X+w/2-s,Y+2+i,s*2,1,i<2||i>17?'#0d0b10':'#a8382c');if(i>4&&i<15)R(X+w/2-s+7,Y+2+i,s*2-14,1,'#5a2418')}R(X+18,Y+8,5,9,'#c9a04e');R(X+w-24,Y+8,5,9,'#c9a04e')},
 cot({R,B},X,Y,w,h){B(X,Y-2,w,h,'#5f4630');R(X+3,Y+1,w-6,h-8,'#7a3a34');R(X+3,Y+1,12,h-8,'#d8d2c0');for(let i=0;i<3;i++)R(X+19+i*9,Y+1,3,h-8,'#4a2420')},
 pipe2({R},X,Y,w,h){R(X+2,Y+h-3,w,5,'#0006');R(X+1,Y,w-2,h-1,'#0d0b10');R(X+3,Y+2,w-6,h-6,'#7a7e84');R(X+3,Y+2,4,h-6,'#a0a4aa');for(let i=0;i<3;i++)R(X+3,Y+10+i*13,w-6,2,'#565a60')}});
/* the outlet the run comes out of, or a worn patch where the trail comes in */
const mouth=({R})=>{const X=START.x,Y=START.y+4;for(let i=0;i<9;i++)R(X-22+i,Y-8+i,44-i*2,1,'#3a2e2055')};
/* a creek runs on under the fences and off into the trees, so it is drawn with the ground, one tile at a time */
const water=({g,R},X,Y)=>{for(const[x,w,a,b]of MP.creek||[]){const X0=x*TS,W=w*TS;if(X+TS<X0-12||X>X0+W+12)continue;g.save();g.beginPath();g.rect(X,Y,TS,TS);g.clip();
 for(let i=Math.max(0,a*TS-Y);i<TS&&Y+i<b*TS;i+=2){const y=Y+i,o=Math.sin(y*.07)*7+Math.sin(y*.19)*3|0,k=(y*37%101)/101;R(X0+o-3,y,W+6,2,'#3a3a30');R(X0+o,y,W,2,'#1f4450');if(k<.4)R(X0+o+4+(k*2.5*(W-18)|0),y,9,1,'#5f98a4')}g.restore()}};
const WILD={...BASE,woods:true,way:'trail',dark:.62,pins:[],crowd:1,types:['camper','ranger','camper','ranger','punk'],bulb:'#ffd98a',path:[],hut:[],
 ground(K,X,Y){turf(K,X,Y,.72);water(K,X,Y);return true},
 floor(K,rm,X,Y){this.hut.includes(rm)?plank(K,X,Y,['#6a4a32','#65462e','#714f36'],'#3a281a'):this.path.includes(rm)?dirtway(K,X,Y):turf(K,X,Y);if(!this.hut.includes(rm))water(K,X,Y)},
 wall({R},rb,X,Y,W){for(let i=0;i<3;i++){R(X,Y+9+i*4,TS,4,shade('#7a5636',1.1-i*.12));R(X,Y+12+i*4,TS,1,'#3a2618')}},
 /* true when this wall tile is a fence, not part of a hut */
 edge(K,x,y,X,Y){for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(isFloor(at(x+a,y+b))&&this.hut.includes(roomOf(x+a,y+b)))return false;turf(K,X,Y,.86);water(K,X,Y);fence(K,X,Y,x,y);return true},
 hang(){},festive(){},
 furn(K){
  /* forest, back to front. Trees keep off the ways to the gaps in the fence, and their tops keep off the clearings */
  const open=(x,y)=>isFloor(at(x,y))||'oOa'.includes(at(x,y)||',');
  for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){if(at(x,y)!==','||(this.creek||[]).some(q=>x>q[0]-1.6&&x<q[0]+q[1]+.6&&y>=q[2]-1)||WINS.some(w=>Math.abs(w.x-x)<=1.5+Math.abs(w.nx)*2&&Math.abs(w.y-y)<=1.5+Math.abs(w.ny)*2))continue;let bad=0;for(let a=-1;a<2;a++)for(let b=-2;b<1;b++)if(open(x+a,y+b))bad=1;if(!bad&&K.r()<.72){let tall=true;for(let b=2;b<6;b++)for(let a=-1;a<2;a++)if(at(x+a,y-b)!==',')tall=y-b<0;pine(K,x*TS+4+(K.r()*16|0),y*TS+20,y&1,tall)}}
  for(const[k,x,y,w,h]of this.f)FURN[k](K,x*TS,y*TS,w*TS,h*TS)}};
const WOODS=[
 {...WILD,key:'w1',name:'Storm pipe',crowd:.9,walls:['#4a4a3c','#4a4a3c'],mini:['#3f5a3a','#3a5648'],f:[['rock',10,13,2,2],['pipe2',14,6,1,2]],
  creek:[[7.2,1.6,15,99]],flat(K){mouth(K);for(let i=0;i<34;i++){const s=Math.sin((i+3)/40*PI)*26|0;K.R(5*TS,15*TS+i,s+6,1,'#80848a');K.R(5*TS,15*TS+i,s,1,i<5||i>29?'#5a5d62':'#0a0c10')}K.R(5*TS,15*TS+24,TS*2.6,4,'#1f4450')}},
 {...WILD,key:'w2',name:'Campsite',path:[2],walls:['#4a4a3c','#4a4a3c','#4a4a3c'],mini:['#3f5a3a','#4a5a34','#5a4a34'],f:[['tent',6,7,3,2],['tent',12,7,3,2],['hearth',11,16,2,2],['log',8,19,3,1],['log',19,12,2,1]],glows:[['#ff9a3a',12,16.8,96,.4]],
  flat(K){mouth(K);const{R,r}=K;for(let i=0;i<50;i++){const u=r()*TAU,d=30+r()*26;R(12*TS+Math.cos(u)*d|0,17*TS+Math.sin(u)*d|0,4,2,'#4a3b2a')}}},
 {...WILD,key:'w3',name:'Ranger station',crowd:.78,hut:[1],path:[3],walls:['#4a4a3c','#6b4a30','#4a4a3c','#4a4a3c','#4a4a3c'],mini:['#3f5a3a','#7a5a3c','#3f5a3a','#5a4a34','#3f5a3a'],f:[['truck',18,12,2,4],['stove',10,10,1,1],['cot',14,13,2,1],['log',10,18,3,1]],glows:[['#ff9a3a',10.5,10.4,60,.34],['#ffd98a',13,11.6,70,.2],['#ffe9a0',19,11.4,34,.24]],
  flat(K){mouth(K);const{R}=K;R(11.4*TS,10.8*TS,3.4*TS,2*TS,'#5a2f28');R(11.4*TS+4,10.8*TS+4,3.4*TS-8,2*TS-8,'#7a463a')}},
 {...WILD,key:'w4',name:'Deer trail',path:[3],crowd:.84,walls:['#4a4a3c','#4a4a3c','#4a4a3c','#4a4a3c'],mini:['#3f5a3a','#2f5560','#4a5a34','#5a4a34'],f:[['oak',8,8,2,2],['oak',14,7,2,2],['rock',22,10,2,2],['bench',8,18,3,2],['bench',13,18,3,2],['canoe',21,18,3,1],['log',13,25,4,1]],
  creek:[[21.4,2.6,0,99]],flat(K){mouth(K);/* planks where the trail crosses it */for(let i=0;i<14;i++){K.R(20.9*TS+i*6,24.6*TS,6,44,i&1?'#6f5238':'#7a5a3e');K.R(20.9*TS+i*6,24.6*TS,1,44,'#3a2a1c')}}},
 {...WILD,key:'w5',name:'The hollow',roomy:1,crowd:.9,path:[1],walls:['#4a4a3c','#4a4a3c'],mini:['#3f5a3a','#5a4a34'],f:[['rock',11,11,2,2],['oak',19,17,2,2]],glows:[['#9fc4ff',16,15,120,.14]],
  flat(K){mouth(K);const{R,r}=K;for(let i=0;i<26;i++){const u=r()*TAU,d=(1.5+r()*5)*TS,a=16.5*TS+Math.cos(u)*d|0,b=15.5*TS+Math.sin(u)*d|0;R(a,b,9,2,'#c9c2ae');R(a-1,b-1,3,4,'#d8d2c0');R(a+7,b-1,3,4,'#d8d2c0')}}}];
