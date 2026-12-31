/* ===== What lies around the hotel's lobby and around Holdout's maps. Scenery only: it keeps to the tiles outside the walls, and clear of every window.
   This file comes after the maps, and hands each of them its ground and its outside ===== */
const asphalt=({R,r,X_},X,Y,kerb)=>{R(X,Y,TS,TS,X_?'#5a6068':'#2c2d32');for(let i=0;i<8;i++)R(X+r()*21|0,Y+r()*22|0,3,1,r()<.5?'#26272b':'#393a40');if(kerb){R(X,Y,TS,5,'#0d0b10');R(X,Y,TS,4,'#77736a');R(X,Y,TS,1,'#a09c90')}return true};
const hedge=({R,X_},x,y,w,h=16)=>{R(x+2,y,w,4,'#0006');R(x,y-h,w,h+1,'#0b120c');R(x+1,y-h+1,w-2,h-1,'#22391f');R(x+1,y-h+1,w-2,h*.45|0,X_?'#c4d3e0':'#3a5a32');for(let i=0;i<w*h/16;i++){const a=x+1+odds(i,x)*(w-4)|0,b=y-h+1+odds(x+i,y)*(h-3)|0;R(a,b,2,1,b<y-h*.55?(X_?'#e4eef5':'#55783f'):'#315029')}};
/* a car at the side of the road, side on and seen from above like the ambulance: roof, windows and hood have a top, 7 deep, over the side that faces you */
const sedan=({R,X_},x,y,c)=>{const w=88,q=7,I='#0d0b10',y0=y+2,B=y+30,hi=shade(c,1.35),lo=shade(c,.62),glass='#2a3a46',top=i=>i<2?16:i<13?13:i<23?13-(i-12)*1.2|0:i<56?1:i<69?1+(i-55)*.95|0:i<86?14:18,cab=i=>i>=13&&i<23||i>=56&&i<69;
 underneath(R,x+45,y+34,50,5,'#0005');for(let i=-1;i<=w;i++){const t=y0+top(clamp(i,0,w-1));R(x+i,t-q-1,1,B-t+q+2,I)}
 for(let i=0;i<w;i++){const t=y0+top(i),a=x+i;R(a,t-q,1,q,cab(i)?glass:X_?'#e4eef5':hi);if(cab(i)&&(i%46<18&&i%46>14))R(a,t-q+1,1,3,'#7f9aac');R(a,t,1,B-t,c);R(a,t,1,1,shade(c,1.6));if(i>16&&i<66&&i!==41&&i!==42&&t<y+11)R(a,t+2,1,y+13-t,i%25<4?'#5f7d90':glass)}
 R(x,B-8,w,1,shade(c,1.2));R(x,B-4,w,4,lo);for(const a of[24,42,64])R(x+a,y+15,1,10,lo);for(const a of[36,56])R(x+a,y+17,5,1,'#d4d9dc');
 R(x-1,y+18,4,5,I);R(x,y+19,3,3,'#e0503c');R(x+w-4,y+19,5,5,I);R(x+w-3,y+20,3,3,'#ffe9a0');for(const a of[-2,w-5]){R(x+a,B-4,7,4,I);R(x+a+1,B-3,5,2,'#8a9298')}
 carWheel(R,x+18,y+35,7);carWheel(R,x+70,y+35,7)};
const parkBench=({R},x,y)=>{R(x+2,y,34,4,'#0006');for(const a of[2,29]){R(x+a,y-12,4,13,'#0d0b10')}R(x,y-18,35,14,'#0d0b10');for(let i=0;i<3;i++)R(x+1,y-17+i*4,33,3,i<2?'#7a5638':'#93683f')};
const flowers=({R,X_},x,y,w)=>{R(x,y-7,w,8,'#0d0b10');R(x+1,y-6,w-2,6,'#33261a');for(let i=2;i<w-3;i+=4){R(x+i,y-9,1,6,'#3d5634');R(x+i-1,y-10+i%3,3,2,X_?'#e4eef5':['#c9a04a','#b8504a','#b9a0c8','#d8d0b8'][(i>>2)%4])}};
/* a round stone fountain, still full of rain */
const fountain=({R},x,y,q)=>{const o=(b,d,c)=>{for(let j=-d*.8|0;j<=d*.8;j++){const l=Math.sqrt(Math.max(0,1-(j/(d*.8+.4))**2))*d|0;R(x-l,y+b+j,l*2+1,1,c)}};o(5,q+2,'#0005');o(2,q,'#0d0b10');o(1,q-1,'#7d786c');o(-2,q-1,'#a8a294');o(-2,q-5,'#0d0b10');o(-1,q-6,'#1f3a42');for(let i=0;i<14;i++)R(x+(odds(i,3)-.5)*q*1.3|0,y-2+(odds(i,4)-.5)*q|0,5,1,'#3f7078');o(-4,8,'#0d0b10');o(-5,7,'#8a8578');R(x-3,y-26,7,22,'#0d0b10');R(x-2,y-25,5,20,'#a8a294');R(x-8,y-30,17,6,'#0d0b10');R(x-7,y-29,15,4,'#b8b2a4')};
const brickStack=({R,X_},x,y,n=2)=>{const w=n*13+6;R(x+w,y-24,5,26,'#0005');R(x,y-32,w,34,'#0d0b10');for(let j=0;j<6;j++)for(let i=0;i<w/8;i++){const a=x+1+i*8-(j&1?4:0),l=Math.max(x+1,a),m=Math.min(x+w-1,a+7)-l;if(m>0)R(l,y-20+j*3.5|0,m,3,shade('#7a4a3c',.8+odds(i,j+x)*.4))}R(x-1,y-34,w+2,14,'#0d0b10');R(x,y-33,w,12,X_?'#c4d3e0':'#8a8074');for(let i=0;i<n;i++){R(x+4+i*13,y-38,10,13,'#0d0b10');R(x+5+i*13,y-37,8,11,'#a8644a');R(x+6+i*13,y-36,6,3,'#1a1210')}};
const skylight=({R},x,y,lit)=>{R(x+3,y,42,5,'#0005');R(x,y-28,42,30,'#0d0b10');R(x+1,y-27,40,28,'#6a727c');for(let i=0;i<3;i++)for(let j=0;j<2;j++){R(x+4+i*12,y-24+j*12,10,10,lit?'#d8a850':'#1f2c3a');R(x+5+i*12,y-23+j*12,4,1,lit?'#fff0c4':'#4f6a80')}};
const roofVent=({R},x,y)=>{R(x+2,y,16,4,'#0005');R(x+3,y-16,10,17,'#0d0b10');R(x+4,y-15,8,15,'#8a949c');R(x,y-22,16,8,'#0d0b10');R(x+1,y-21,14,6,'#a8b2ba');R(x+1,y-17,14,1,'#5a646c')};
/* a wooden water tank on legs */
const waterTank=({R,X_},x,y)=>{R(x+4,y-2,54,8,'#0006');for(const a of[4,24,44]){R(x+a,y-22,6,24,'#0d0b10');R(x+a+1,y-21,4,22,'#5a4636')}R(x,y-66,54,48,'#0d0b10');for(let i=0;i<13;i++)R(x+1+i*4,y-56,4,37,shade('#7a5a40',1.25-Math.abs(i-4)*.09));for(const b of[-50,-38,-26])R(x+1,y+b,52,2,'#3a3f46');for(let j=0;j<14;j++){const l=27-Math.abs(j-9)*(j<9?2.6:1.2)|0;R(x+27-l,y-74+j,l*2,1,'#0d0b10');if(l>2)R(x+28-l,y-74+j,l*2-2,1,X_?'#dbe6ef':shade('#5a626c',1.25-j*.04))}};
/* the hotel's name on the roof, half its lamps gone. You read it from the street, so it stands with its back to the house */
const roofSign=({R},x,y)=>{const F={H:'101101111101101',O:'111101101101111',T:'111010010010010',E:'111100110100111',L:'100100100100111'};R(x-4,y,150,5,'#0006');for(let i=0;i<6;i++){R(x+i*27,y-14,4,16,'#0d0b10');R(x+1+i*27,y-13,2,14,'#6a727c')}R(x-4,y-16,148,4,'#0d0b10');R(x-3,y-15,146,2,'#7a848e');
 [...'HOTEL'].forEach((c,k)=>{const on=k!==1&&k!==4;for(let i=0;i<15;i++)if(F[c][i]==='1'){const a=x+k*29+i%3*7,b=y-52+(i/3|0)*7;R(a-1,b-1,9,9,'#0d0b10')}for(let i=0;i<15;i++)if(F[c][i]==='1'){const a=x+k*29+i%3*7,b=y-52+(i/3|0)*7;R(a,b,7,7,on?'#d8443a':'#5a2a2a');if(on)R(a+2,b+2,3,3,'#ffc0a0')}})};
const helpSign=({R},x,y)=>{R(x+3,y,18,4,'#0006');for(const a of[2,18]){R(x+a,y-34,4,35,'#0d0b10');R(x+a+1,y-33,2,33,'#8a9298')}R(x-3,y-44,30,26,'#0d0b10');R(x-2,y-43,28,24,'#2f5a8a');R(x-2,y-43,28,1,'#7aa0c8');R(x+5,y-39,4,16,'#f0ece0');R(x+15,y-39,4,16,'#f0ece0');R(x+9,y-33,6,4,'#f0ece0')};
/* Night shift's lobby: a front garden, and the hotel's drive along the street */
const lobbyYard={ground(K,X,Y,x,y){return y>19&&asphalt(K,X,Y,y===20)},outside(K){
 leafy(K,30,128,22);leafy(K,414,52,14);hedge(K,4,38,58);hedge(K,82,30,72);hedge(K,264,30,62);hedge(K,384,176,44);shrub(K,418,330,22);shrub(K,16,226,24);
 leafy(K,34,430,24);flowers(K,66,424,24);fountain(K,374,414,30);flowers(K,318,452,34);flowers(K,404,452,24);streetLamp(K,86,474);streetLamp(K,324,474);sedan(K,28,466,'#3a4a5c');sedan(K,312,466,'#6a2f34')}};
/* the same hotel in Holdout: the garden below, and upstairs the roof the windows open onto */
const hotelYard={outside(K){
 leafy(K,24,112,20);leafy(K,888,112,20);shrub(K,22,214,26);hedge(K,6,290,36,18);hedge(K,6,326,36,18);leafy(K,22,474,18);shrub(K,24,520,26);hedge(K,874,214,34,18);shrub(K,890,362,26);leafy(K,890,452,18);parkBench(K,872,506);
 for(const[x,w]of[[78,60],[190,120],[352,50],[442,90],[620,120],[780,100]])hedge(K,x,24,w,14);streetLamp(K,42,596);streetLamp(K,878,596);flowers(K,204,588,70);flowers(K,410,588,90);sedan(K,30,588,'#4a5a48');sedan(K,206,588,'#3a4a5c');sedan(K,632,588,'#6a2f34');sedan(K,752,588,'#8a8578');
 brickStack(K,10,730,1);roofVent(K,14,900);roofVent(K,20,960);brickStack(K,864,940,1);roofVent(K,880,1030);skylight(K,370,1120,1);brickStack(K,520,1112,3);waterTank(K,790,1176);roofSign(K,556,1186);roofVent(K,740,1130);roofVent(K,430,1180);skylight(K,350,1186);roofVent(K,20,1130)},
 ground(K,X,Y,x,y){return y===25?asphalt(K,X,Y,1):HOTELROOF.call(MAPS.hotel,K,X,Y,x,y)}},HOTELROOF=MAPS.hotel.ground;
/* the old hospital: a drive for ambulances, benches for whoever waited */
const wardYard={ground(K,X,Y,x,y){return y===23&&asphalt(K,X,Y,1)},outside(K){
 leafy(K,24,96,20);leafy(K,648,98,20);hedge(K,72,24,40,14);hedge(K,160,24,190,14);hedge(K,440,24,40,14);hedge(K,552,24,50,14);parkBench(K,6,176);shrub(K,24,288,28);shrub(K,20,332,24);leafy(K,22,508,18);shrub(K,650,226,26);leafy(K,650,318,18);parkBench(K,630,372);shrub(K,650,500,26);
 helpSign(K,56,556);ambulance(K,262,574,8);sedan(K,474,534,'#5a4a42');streetLamp(K,16,566);streetLamp(K,640,560);hedge(K,582,558,44,14)}};
/* the rail yard: a siding on the left, the telegraph line on the right, and a street before the waiting room */
const railYard={ground(K,X,Y,x,y){if(x<13&&y>38){if(y>40)return asphalt(K,X,Y,y===41);K.R(X,Y,TS,TS,'#26272c');for(let j=0;j<2;j++)for(let i=0;i<2;i++)K.R(X+i*12,Y+j*12,11,11,shade(K.X_?'#8f9aa4':'#3b3c42',.86+K.r()*.24));return true}return ballast(K,X,Y,.6)},outside(K){trackUp(K,30*TS,0,3,16,24);
 trackUp(K,23,0,37.4,14,20);coalWagon(K,3,-30,40,92,'#4a5a62');coalWagon(K,3,336,40,96);coalWagon(K,3,560,40,96,'#4a5a62');bufferStop(K,23,898);trackUp(K,116,0,3.6,14,20);coalWagon(K,96,-40,40,100);bufferStop(K,116,90);semaphore(K,282,124,1);coalHeap(K,270,40,44);relay(K,60,160);sleepers(K,150,60,44);
 telegraph(K,[[868,1000],[868,660],[868,380]]);coalHeap(K,862,300,40);sleepers(K,844,560,34);relay(K,846,830);sleepers(K,424,1022,60);relay(K,520,1024);coalHeap(K,740,1024,54);semaphore(K,420,42);
 streetLamp(K,26,1004);streetLamp(K,292,1004);taxi(K,56,990)}};
/* Holdout's tower: the street round its lobby, then the city from two heights */
const towerYard={street:19,ground(K,X,Y,x,y){return y<19?townGround(K,X,Y,x,y):CITY(K,X,Y,x,y)},outside(K){
 for(const[x,y,c]of[[1,34,'#3f5a78'],[1,120,'#5a4a42'],[1,290,'#7a3a34'],[1,360,'#8f959c'],[MW-23,50,'#4a5a48'],[MW-23,142,'#c8982c'],[MW-23,320,'#5a4a6a']])parked(K,x,y,c);
 dumpster(K,90,38);dumpster(K,600,38,'#4a5a78');dumpster(K,650,38);shrub(K,250,34,24);streetLamp(K,38,190);streetLamp(K,MW-38,196);patrol(K,196,414);barrier(K,374,450);postbox(K,374,424);barrier(K,502,452);sedan(K,560,412,'#5a4a42');barrier(K,680,448)}};
Object.assign(MAPS.d0,lobbyYard);if(MAPS.d0m)Object.assign(MAPS.d0m,lobbyYard);Object.assign(MAPS.hotel,hotelYard);Object.assign(MAPS.hospital,wardYard);Object.assign(MAPS.yard,railYard);
Object.assign(MAPS.tower,towerYard,{talls:[0,1,.6]});Object.assign(MAPS.water,{sub:7,ground:soil});
