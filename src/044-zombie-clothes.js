/* ===== 2d. What the zombies wear =====
   LOOKS (040) has the colors, and alt three shirt colors. DRESS says how each outfit is drawn:
   top(R,f,b,L,q) paints on the body, from the front (f 0), the back (1) and the side (2, facing right). The body is 12 wide from x 6, its shoulders are at 12+b and its belt at 20+b.
   head(R,f,x0,y0,L,q) draws hair and hat, in a 12x11 space from x0,y0. q has n (which zombie, 0 to 29), her, blood, and BLK for things that stick out of the body.
   sleeve: its color, if it isn't the shirt's. long: sleeves to the wrist. glove, legs: colors. hem: how far down a coat or dress goes. sex: 0 or 1 if it is always the same.
   own: always the hair color from LOOKS. whole: no torn clothes. hood: covers the face.
   An outfit never changes how a zombie fights, so it must not promise that it does. Only armor counts (171). Which place has which is `types` on each map */
Object.assign(LOOKS,{
 /* anywhere */
 casual:{skin:'#90a47e',hair:'#4a3426',alt:['#4f7a8f','#a8553f','#6f7f4a'],pants:'#3a4a68',boot:'#d8d4c8'},
 hoodie:{skin:'#8b9f86',hair:'#2f2a28',alt:['#5a5f6a','#7a3a40','#3f5f52'],pants:'#33363f',boot:'#8a3a34'},
 /* the hotel */
 guest:{skin:'#98aa88',hair:'#6a5a48',alt:['#d8d2c4','#8fa8b8','#b8889a'],pants:'#8fa07e',boot:'#d8d2c4'},
 waiter:{skin:'#8fa27c',hair:'#241f1c',alt:['#23232b','#5a2430','#2c3a34'],pants:'#1f1f26',boot:'#121216'},
 gown:{skin:'#9aab8c',hair:'#5a3322',alt:['#8a2438','#2f4a7a','#3f6a4a'],pants:'#8fa07e',boot:'#c0a050'},
 bowler:{skin:'#90a47e',hair:'#4a3a2a',alt:['#3f8a8f','#b8573f','#7a4a8f'],pants:'#4a4538',boot:'#b8452f'},
 /* wet places and works */
 worker:{skin:'#869a74',hair:'#3a3028',alt:['#e0702a','#d8b02a','#c85a2a'],pants:'#3a4250',boot:'#2a2520'},
 diver:{skin:'#7fa8a0',hair:'#24302e',alt:['#22262e','#26343f','#2f2a36'],pants:'#1c2028',boot:'#d8a82e'},
 /* the woods */
 hunter:{skin:'#8da07c',hair:'#5a4632',alt:['#5f5a3a','#4a5640','#6a4f38'],pants:'#4f4a36',boot:'#33261c'},
 logger:{skin:'#93a583',hair:'#6a4426',alt:['#a83a2f','#3a5f8a','#4f7a42'],pants:'#3f4a66',boot:'#7a5230'},
 /* the railway */
 porter:{skin:'#8fa27c',hair:'#33302e',alt:['#2f3f66','#3a3f4a','#28504a'],pants:'#242c44',boot:'#121216'},
 traveler:{skin:'#94a684',hair:'#5a5046',alt:['#a8916a','#6a6458','#5a4a44'],pants:'#3a3634',boot:'#2a1c14'},
 /* the tower */
 exec:{skin:'#94a684',hair:'#2a2624',alt:['#2f3644','#4a4550','#3a3230'],pants:'#262b36',boot:'#121216'},
 tech:{skin:'#90a47e',hair:'#3a2e26',alt:['#2f7a8a','#5a6a8a','#7a7f86'],pants:'#4a4a44',boot:'#26262c'},
 fire:{skin:'#8b9a78',hair:'#33261c',alt:['#b8975a','#3a3a40','#9a7a48'],pants:'#a08450',boot:'#1c1a1a'},
 /* the labs */
 doc:{skin:'#9cae90',hair:'#7a7468',alt:['#7f9fc0','#a8685a','#6a8a72'],pants:'#4a5058',boot:'#26262c'},
 hazmat:{skin:'#8fa886',hair:'#2a2a2a',alt:['#e0c02e','#d8d8d0','#e08a2e'],pants:'#c8a828',boot:'#2a2e34'}});
/* a cap with a peak, for every uniform. band: the strip above the peak */
const peaked=(R,f,x0,y0,L,q,c,band,badge)=>{bareHead(R,f,x0,y0,L,q);R(x0,y0-3,12,3,c);R(x0-1,y0-2,14,2,c);R(x0+1,y0-3,8,1,shade(c,1.45));R(x0,y0,12,1,band);if(f===0){R(x0,y0+1,12,1,'#0f1116');if(badge)R(x0+5,y0-2,2,2,badge)}if(f===2)R(x0+8,y0+1,6,1,'#0f1116')},
 hardhat=(R,f,x0,y0,L,q,c,lamp)=>{bareHead(R,f,x0,y0,L,q);const d=shade(c,.78);R(x0+1,y0-3,10,2,c);R(x0,y0-2,12,3,c);R(x0+2,y0-3,5,1,shade(c,1.35));R(x0-1,y0+1,f===2?15:14,1,d);if(lamp&&f===0){R(x0+4,y0-2,4,3,'#3a3d45');R(x0+5,y0-1,2,1,'#fff3b0')}if(lamp&&f===2){R(x0+10,y0-2,3,3,'#3a3d45');R(x0+12,y0-1,1,1,'#fff3b0')}};
/* hair with a bald patch where the skull shows, on some of them */
function bareHead(R,f,x0,y0,L,q){drawHair(R,x0,y0,f,L.hair,L.style);if(f<2&&q&&q.n%3===0&&L.style!=='Bun')R(x0+8,y0,2,2,L.skin)}
const HIVIS='#e8e8dc',
 /* front edges of an open coat over a shirt */
 opened=(R,f,b,L,shirt,h)=>{const d=shade(L.top,.68);if(f===0){R(10,12+b,4,h,shirt);R(9,12+b,1,h,d);R(14,12+b,1,h,d)}if(f===2){R(15,12+b,3,h,shirt);R(14,12+b,1,h,d)}},
 tie=(R,f,b,c)=>{if(f===1)return;const x=f?16:11;R(x,12+b,2,7,c);R(x,15+b,1,2,shade(c,1.4))},
 checks=(R,b,L)=>{for(let i=0;i<3;i++){R(6,14+b+i*3,12,1,shade(L.top,.6));R(8+i*4,12+b,1,9,shade(L.top,.7))}};
const DRESS={
 office:{sleeve:0,top(R,f,b,L,q){if(q.n%4!==3)tie(R,f,b,['#9b2a2a','#2f4a7a','#4a6a3a'][q.n%3||0]);if(f!==1)R(f?13:10,12+b,4,1,'#eceee6');R(7,17+b,3,3,q.blood);R(6,20+b,12,1,'#1d1b1f')}},
 nurse:{sex:1,own:1,hem:11.6,top(R,f,b,L,q){if(f!==1){R(f?13:14,14+b,3,1,'#2f7f86');R(f?14:15,13+b,1,3,'#2f7f86');R(8,18+b,4,3,q.blood)}R(6,17+b,12,1,shade(L.top,.78))},
  head(R,f,x0,y0,L){const H=L.hair;R(x0,y0,12,3,H);R(x0,y0+2,2,8,H);if(f!==2)R(x0+10,y0+2,2,8,H);if(f===1)R(x0,y0,12,10,H);R(x0+2,y0-1,8,3,'#eef2ec');R(x0+5,y0-1,2,3,'#2f7f86');R(x0+4,y0,4,1,'#2f7f86')}},
 mech:{sleeve:'#c9823a',top(R,f,b,L,q){R(6,12+b,12,3,'#c9823a');R(8,12+b,2,4,shade(L.top,1.1));R(14,12+b,2,4,shade(L.top,1.1));if(f!==1){R(10,16+b,5,3,shade(L.top,1.3));R(11,16+b,3,1,'#d8d4c4')}R(7,18+b,3,2,shade(L.top,.5))},
  head(R,f,x0,y0,L,q){bareHead(R,f,x0,y0,L,q);R(x0,y0-1,12,4,'#c9823a');R(x0,y0-1,12,1,'#e6a45a');if(f===0)R(x0,y0+3,12,1,'#8d5722');if(f===2)R(x0+9,y0+2,5,1,'#8d5722')}},
 soldier:{long:1,top(R,f,b,L){const d=shade(L.top,.7),l=shade(L.top,1.22);R(8,14+b,3,2,d);R(13,17+b,3,2,l);R(6,20+b,12,1,'#2b2616');if(f!==1){R(7,16+b,3,3,d);R(14,14+b,3,3,d);R(7,16+b,3,1,l)}},
  head(R,f,x0,y0,L,q){/* a field cap. The helmet is for those in armor */bareHead(R,f,x0,y0,L,q);R(x0,y0-2,12,3,'#525c34');R(x0+1,y0-2,7,1,'#7b8650');R(x0+3,y0-1,3,1,'#414a29');R(x0,y0+1,12,1,'#3a4226');if(f===0)R(x0+1,y0+2,10,1,'#2b2f1c');if(f===2)R(x0+9,y0+1,5,1,'#2b2f1c')}},
 patient:{hem:12.6,flare:.5,top(R,f,b,L,q){for(let i=0;i<4;i++)R(7+i*3,14+b+(i&1)*3,1,1,shade(L.top,.7));if(f===1){R(11,12+b,2,12,q.Sd);R(10,15+b,4,1,'#e8e8de')}else R(8,19+b,3,2,q.blood)},
  head(R,f,x0,y0,L,q){bareHead(R,f,x0,y0,L,0);if(q.n%5===3)return;R(x0,y0+1,12,3,'#e8e6d8');R(x0,y0+3,12,1,'#b9b7a6');if(f===0)R(x0+8,y0+1,3,2,q.blood)}},
 punk:{own:1,sleeve:'skin',top(R,f,b){R(6,12+b,3,8,'#1d1b22');R(15,12+b,3,8,'#1d1b22');for(let i=0;i<3;i++){R(7,13+b+i*2,1,1,'#c9cfd8');R(16,13+b+i*2,1,1,'#c9cfd8')}R(6,20+b,12,1,'#c9cfd8')},
  head(R,f,x0,y0,L,q){drawHair(R,x0,y0,f,[L.hair,'#d84a7a','#4a8ad8'][q.n%3],'Mohawk')}},
 bell:{long:1,top(R,f,b,L,q){const G='#e0b84e';R(6,12+b,12,1,G);R(6,20+b,12,1,G);if(f!==1)for(let i=0;i<3;i++){R(f?13:9,14+b+i*2,1,1,'#ffd257');R(f?16:14,14+b+i*2,1,1,'#ffd257')}R(8,18+b,2,2,q.blood)},
  head(R,f,x0,y0,L,q){bareHead(R,f,x0,y0,L,q);R(x0+1,y0-3,10,4,L.top);R(x0+1,y0-3,10,1,shade(L.top,1.4));R(x0+1,y0,10,1,'#e0b84e')}},
 cop:{top(R,f,b,L,q){R(6,20+b,12,2,'#0f1116');R(7,13+b,10,6,'#3a4658');R(7,13+b,10,1,'#566880');if(f!==1){R(f?13:8,14+b,2,3,'#ffd257');R(9,17+b,3,2,q.blood)}else R(8,15+b,8,2,'#e8e4d8')},
  head(R,f,x0,y0,L,q){peaked(R,f,x0,y0,L,q,'#26344a','#0f1116','#ffd257')}},
 camper:{top(R,f,b,L,q){checks(R,b,L);if(f===1){q.BLK(7,12+b,10,9,'#5a6a3a');q.BLK(8,13+b,8,2,'#7a8a52');q.BLK(9,17+b,6,3,'#43502b')}else R(9,18+b,3,3,q.blood);if(f===2){q.BLK(4,13+b,4,8,'#5a6a3a');q.BLK(4,16+b,3,1,'#43502b')}},
  head(R,f,x0,y0,L,q){bareHead(R,f,x0,y0,L,q);if(q.n%2)drawHat(R,x0,y0,f,'Beanie',['#a8402f','#4f7a58','#c8963a'][q.n%3])}},
 ranger:{top(R,f,b,L,q){R(6,20+b,12,2,'#3a2a1a');if(f!==1){R(f?14:13,14+b,3,3,'#ffd257');R(8,14+b,3,2,shade(L.top,.7));R(8,17+b,3,3,q.blood)}R(6,12+b,12,1,shade(L.top,1.4))},
  head(R,f,x0,y0,L,q){bareHead(R,f,x0,y0,L,q);const c='#8a7248';R(x0+2,y0-4,8,4,c);R(x0+2,y0-4,6,1,'#b09a68');R(x0+2,y0-1,8,1,'#3a2a1a');R(x0-3,y0,18,2,'#97804f');R(x0-3,y0+1,18,1,'#5f4c2c')}},
 drown:{top(R,f,b,L,q){R(8,12+b,2,7,'#3f7a48');R(9,18+b,2,4,'#2f5f3a');R(14,14+b,1,8,'#3f7a48');R(6,17+b,12,1,shade(L.top,.6));if(f!==1){R(11,13+b,3,3,q.Sl);R(15,19+b,1,3,'#8fd0d8')}},
  head(R,f,x0,y0,L,q){bareHead(R,f,x0,y0,L,q);R(x0+1,y0-1,3,2,'#3f7a48');R(x0+3,y0+1,1,4,'#3f7a48');if(f!==2)R(x0+11,y0+1,1,6,'#2f5f3a')}},
 maid:{sex:1,own:1,hem:11.6,flare:.8,top(R,f,b,L,q){if(f!==1){R(f?12:8,14+b,f?6:8,10,'#e8e6dc');R(f?12:8,14+b,f?6:8,1,'#ffffff');R(9,19+b,4,3,q.blood)}else{R(6,17+b,12,1,'#e8e6dc');R(10,17+b,4,4,'#ffffff')}R(7,12+b,10,1,'#e8e6dc')},
  head(R,f,x0,y0,L){drawHair(R,x0,y0,f,L.hair,'Bun');R(x0+1,y0-1,10,2,'#f4f2ea');for(let i=0;i<4;i++)R(x0+1+i*3,y0-2,2,1,'#f4f2ea')}},
 chef:{long:1,top(R,f,b,L,q){if(f!==1){for(let i=0;i<3;i++){R(f?12:9,13+b+i*2,1,1,'#55585f');R(f?15:14,13+b+i*2,1,1,'#55585f')}R(8,12+b,8,1,'#b8352f');R(9,16+b,5,4,q.blood)}R(6,20+b,12,2,'#b9bab2')},
  head(R,f,x0,y0,L,q){bareHead(R,f,x0,y0,L,q);R(x0+1,y0-2,10,3,'#dcdcd4');R(x0,y0-6,12,4,'#ecece4');R(x0+2,y0-7,8,1,'#ecece4');R(x0+3,y0-5,1,3,'#c9c9c0');R(x0+8,y0-5,1,3,'#c9c9c0')}},
 casual:{top(R,f,b,L,q){const k=q.n%3,d=shade(L.top,.68);if(k===0)for(const y of[14,17])R(6,y+b,12,1,'#e4e0d2');if(k===1&&f===0){R(9,14+b,6,4,'#e4e0d2');R(10,15+b,4,2,d)}if(k===2){checks(R,b,L)}if(f===0)R(10,12+b,4,1,L.skin);R(7,18+b,3,2,q.blood)},
  head(R,f,x0,y0,L,q){bareHead(R,f,x0,y0,L,q);if(q.n%6===4)drawHat(R,x0,y0,f,'Cap',['#a83a34','#3f6a4a','#3a4a7a'][q.n%5%3])}},
 hoodie:{long:1,top(R,f,b,L,q){drawTop(R,(h,x,y,w,j)=>R(x,y,w,j,h),f,b,{...L,cut:'Hoodie',pack:''});if(f!==1)R(8,18+b,3,2,q.blood)},
  head(R,f,x0,y0,L,q){if(q.n%3)return bareHead(R,f,x0,y0,L,q);/* the hood is up */const c=shade(L.top,.92),d=shade(c,.7);R(x0+1,y0-2,10,2,c);R(x0-1,y0-1,14,3,c);R(x0+2,y0-2,6,1,shade(c,1.3));if(f===0){R(x0-1,y0+2,2,8,c);R(x0+11,y0+2,2,8,c);R(x0+1,y0+2,10,1,d);R(x0+1,y0+3,10,1,L.hair)}if(f===1){R(x0-1,y0+1,14,10,c);R(x0+5,y0+1,2,9,d)}if(f===2){R(x0-1,y0+1,6,10,c);R(x0+5,y0+2,1,8,d);R(x0+5,y0+2,6,1,d)}}},
 guest:{hem:13.6,flare:.5,long:1,top(R,f,b,L,q){const d=shade(L.top,.74),w=shade(L.top,1.25);if(f===0){R(10,12+b,4,3,L.skin);R(11,15+b,2,1,L.skin);for(let i=0;i<4;i++){R(9+(i>>1),12+b+i,1,1,w);R(14-(i>>1),12+b+i,1,1,w)}R(12,16+b,1,10,d);R(12,19+b,2,5,w)}if(f===2){R(15,12+b,3,2,L.skin);R(14,13+b,1,12,d)}R(6,18+b,12,2,d);if(f!==1)R(7,21+b,3,2,q.blood)},
  head(R,f,x0,y0,L,q){if(q.n%4!==1)return bareHead(R,f,x0,y0,L,q);/* a towel around wet hair */R(x0,y0-3,11,4,'#e4e0d4');R(x0+2,y0-5,7,3,'#f4f0e6');R(x0,y0,12,2,'#d0cabc');R(x0+3,y0-4,1,4,'#c4beb0');R(x0+7,y0-4,1,4,'#c4beb0')}},
 waiter:{sleeve:'#e4e2d8',long:1,own:0,top(R,f,b,L,q){if(f===0){R(10,12+b,4,5,'#ece9de');R(10,13+b,4,1,'#8a2430');R(11,13+b,2,1,'#c8404a');for(const y of[17,19])R(12,y+b,1,1,'#ffd257')}if(f===2){R(15,12+b,3,4,'#ece9de');R(15,13+b,2,1,'#8a2430')}R(6,20+b,12,3,'#ece9de');if(f!==1)R(8,20+b,3,2,q.blood)}},
 gown:{sex:1,sleeve:'skin',hem:14.6,flare:.75,top(R,f,b,L,q){const l=shade(L.top,1.5);if(f===1){R(8,12+b,8,4,L.skin)}else{R(6,12+b,12,2,L.skin);R(f?13:9,12+b,f?4:6,1,'#f0e6b8');R(f?15:11,13+b,2,1,'#ffd257')}R(6,18+b,12,1,l);for(let i=0;i<7;i++)R(7+(i*5)%10,15+b+(i*3)%11,1,1,l);if(f!==1)R(8,20+b,3,3,q.blood)},
  head(R,f,x0,y0,L,q){drawHair(R,x0,y0,f,L.hair,q.n%4<2?'Bun':'Long');if(f!==1)R(x0+(f?4:0),y0+8,1,2,'#ffd257')}},
 bowler:{top(R,f,b,L,q){const w='#ece4cc';if(f===0){R(6,12+b,3,9,w);R(15,12+b,3,9,w);R(10,12+b,4,1,w);R(12,13+b,1,8,shade(L.top,.6));R(9,15+b,2,1,'#ffd257')}if(f===1){R(7,14+b,10,3,w);R(8,15+b,8,1,'#a83a34')}if(f===2){R(6,12+b,4,9,w);R(13,15+b,2,1,'#ffd257')}if(f!==1)R(10,18+b,3,2,q.blood)}},
 worker:{sleeve:'#4a5668',top(R,f,b,L,q){for(const y of[15,18])R(6,y+b,12,1,HIVIS);if(f===0){R(8,12+b,1,9,HIVIS);R(15,12+b,1,9,HIVIS);R(11,12+b,2,9,'#4a5668');R(9,19+b,3,2,q.blood)}if(f===1){R(8,12+b,1,9,HIVIS);R(15,12+b,1,9,HIVIS)}if(f===2)R(11,12+b,1,9,HIVIS)},
  head(R,f,x0,y0,L,q){hardhat(R,f,x0,y0,L,q,['#e0b02e','#e8e4d8','#d8652e'][q.n%3],q.n%2)}},
 diver:{own:1,long:1,whole:1,glove:'#1a1c22',top(R,f,b,L){const c='#d8a82e';if(f===0){R(8,12+b,1,8,c);R(15,12+b,1,8,c);R(8,16+b,8,1,c);R(12,12+b,1,4,'#4a525e')}if(f===2)R(13,12+b,1,8,c);R(6,20+b,12,1,'#4a525e');R(14,20+b,2,1,'#c9cfd8')},
  head(R,f,x0,y0,L){const c=L.top,h=shade(c,1.7);R(x0+1,y0-1,10,1,c);R(x0,y0,12,3,c);R(x0+2,y0-1,5,1,h);if(f===1)R(x0,y0,12,11,c);if(f===0){R(x0,y0+3,1,8,c);R(x0+11,y0+3,1,8,c);R(x0+1,y0+1,10,2,'#d8a82e');R(x0+2,y0+1,3,1,'#8fd0d8');R(x0+7,y0+1,3,1,'#8fd0d8')}if(f===2){R(x0,y0+3,4,8,c);R(x0+7,y0+1,5,2,'#d8a82e');R(x0+9,y0+1,2,1,'#8fd0d8');R(x0,y0+2,7,1,'#4a525e')}}},
 hunter:{long:1,top(R,f,b,L,q){const o='#e8702a',d='#b04f1a';if(f===0){R(7,12+b,4,8,o);R(13,12+b,4,8,o);R(11,12+b,2,8,L.top);R(8,17+b,2,2,d);R(14,17+b,2,2,d)}if(f===1){R(7,12+b,10,8,o);R(9,14+b,6,3,'#f0e8d0')}if(f===2){R(7,12+b,8,8,o);R(9,17+b,3,2,d)}R(6,20+b,12,1,'#3a2a1a');if(f!==1)R(8,15+b,2,2,q.blood)},
  head(R,f,x0,y0,L,q){bareHead(R,f,x0,y0,L,q);drawHat(R,x0,y0,f,'Cap','#d8622a')}},
 logger:{sex:0,top(R,f,b,L,q){checks(R,b,L);const s='#3a2a1a';if(f!==2){R(8,12+b,1,9,s);R(15,12+b,1,9,s)}else R(12,12+b,1,9,s);R(6,20+b,12,1,s);if(f!==1)R(10,17+b,3,3,q.blood)},
  head(R,f,x0,y0,L,q){bareHead(R,f,x0,y0,L,q);if(f!==1){if(f===0){R(x0,y0+6,1,4,L.hair);R(x0+11,y0+6,1,4,L.hair);R(x0+1,y0+8,2,4,L.hair);R(x0+9,y0+8,2,4,L.hair);R(x0+3,y0+11,6,2,shade(L.hair,.8))}else{R(x0+3,y0+6,2,5,L.hair);R(x0+5,y0+10,3,3,L.hair)}}if(q.n%3)drawHat(R,x0,y0,f,'Beanie',['','#3a4a66','#8a3a30'][q.n%3])}},
 porter:{long:1,hem:10.6,top(R,f,b,L,q){const G='#d8b04a';if(f===0){R(10,12+b,4,2,'#e8e4d8');R(12,14+b,1,9,shade(L.top,.6));for(const y of[14,16,18]){R(10,y+b,1,1,G);R(14,y+b,1,1,G)}}if(f===2)for(const y of[14,16,18])R(15,y+b,1,1,G);R(6,12+b,2,1,G);R(16,12+b,2,1,G);R(6,20+b,12,1,shade(L.top,.55));if(f!==1)R(7,17+b,3,2,q.blood)},
  head(R,f,x0,y0,L,q){peaked(R,f,x0,y0,L,q,L.top,'#a83038','#ffd257')}},
 traveler:{long:1,hem:13.6,flare:.5,top(R,f,b,L,q){const d=shade(L.top,.7);opened(R,f,b,L,'#d8d4c8',5);if(f===0){R(12,17+b,1,8,d);for(const y of[17,19]){R(10,y+b,1,1,d);R(14,y+b,1,1,d)}}if(f===1)R(12,20+b,1,6,d);R(6,18+b,12,1,d);R(11,18+b,2,1,'#c7a24a');if(f!==1)R(7,20+b,3,2,q.blood)},
  head(R,f,x0,y0,L,q){bareHead(R,f,x0,y0,L,q);if(q.her?q.n%3===1:q.n%4<3){const c=shade(L.top,.62);R(x0+1,y0-4,10,4,c);R(x0+2,y0-4,6,1,shade(c,1.5));R(x0+1,y0-1,10,1,'#1d1a1a');R(x0-2,y0,16,1,shade(c,1.2));R(x0-2,y0+1,16,1,shade(c,.7))}}},
 exec:{long:1,top(R,f,b,L,q){opened(R,f,b,L,'#e4e2da',6);if(f===0){R(11,12+b,2,5,['#9b2a2a','#2f5a7a','#c09a3a'][q.n%3]);for(let i=0;i<3;i++){R(9-(i===1),12+b+i*2,1,2,shade(L.top,1.5));R(14+(i===1),12+b+i*2,1,2,shade(L.top,1.5))}R(12,18+b,1,1,'#c9cfd8');R(15,14+b,2,1,'#e4e2da')}if(f===2)R(16,12+b,1,5,'#9b2a2a');if(f===1)R(12,17+b,1,5,shade(L.top,.6));if(f!==1)R(8,17+b,2,3,q.blood)},
  head(R,f,x0,y0,L,q){drawHair(R,x0,y0,f,L.hair,q.her?L.style:'Slicked back')}},
 tech:{top(R,f,b,L,q){if(f===0){R(10,12+b,4,2,shade(L.top,.6));R(9,12+b,1,4,'#e0702a');R(14,12+b,1,4,'#e0702a');R(10,16+b,4,3,'#f0ece0');R(11,17+b,1,1,'#3a4a68');R(13,17+b,1,1,'#8a8478')}R(6,20+b,12,1,'#26262c');R(15,20+b,2,2,'#c9cfd8');if(f!==1)R(7,18+b,2,2,q.blood)},
  head(R,f,x0,y0,L,q){bareHead(R,f,x0,y0,L,q);const c='#23252c';if(f===2){R(x0+4,y0-1,2,5,c);R(x0+3,y0+4,4,4,c);R(x0+4,y0+5,2,2,'#5a6270');R(x0+7,y0+8,3,1,c)}else{R(x0+1,y0-2,10,1,c);R(x0-1,y0-1,2,5,c);R(x0+11,y0-1,2,5,c);R(x0-1,y0+4,2,3,'#5a6270');R(x0+11,y0+4,2,3,'#5a6270')}}},
 fire:{long:1,own:1,hem:11.6,glove:'#3a3430',top(R,f,b,L,q){const y='#e8e04a';for(const r of[15,20]){R(6,r+b,12,1,y);R(6,r+1+b,12,1,'#c9cfd8')}if(f===0){R(12,12+b,1,11,shade(L.top,.55));R(8,17+b,3,2,q.blood)}if(f===1)R(8,13+b,8,1,shade(L.top,.6))},
  head(R,f,x0,y0,L,q){bareHead(R,f,x0,y0,L,q);const c='#b8302a',l='#e2675a',d='#7a1e1c';R(x0+2,y0-5,8,1,c);R(x0+1,y0-4,10,4,c);R(x0+2,y0-4,4,1,l);R(x0+5,y0-5,2,5,d);R(x0-1,y0,14,2,c);R(x0-1,y0+1,14,1,d);if(f===0)R(x0+4,y0-3,4,3,'#ffd257');if(f===1)R(x0-1,y0+2,14,2,d);if(f===2)R(x0-3,y0+1,5,2,d)}},
 doc:{sleeve:'#e6e8e4',long:1,hem:13.6,flare:.4,top(R,f,b,L,q){const w='#e6e8e4',d='#b8beba';if(f===0){R(6,12+b,4,14,w);R(14,12+b,4,14,w);R(9,12+b,1,14,d);R(14,12+b,1,14,d);R(11,13+b,2,6,'#7a2f3a');R(15,15+b,2,2,d);R(15,14+b,1,1,'#3a5fa8');R(7,19+b,3,3,q.blood)}if(f===1){R(6,12+b,12,14,w);R(12,18+b,1,8,d);R(8,18+b,8,1,d)}if(f===2){R(6,12+b,9,14,w);R(14,12+b,1,14,d);R(9,19+b,3,2,q.blood)}},
  head(R,f,x0,y0,L,q){bareHead(R,f,x0,y0,L,q);if(q.n%3!==1&&f!==1){const c='#2a2c34';if(f===0){for(const x of[1,6]){R(x0+x,y0+3,5,1,c);R(x0+x,y0+4,1,3,c);R(x0+x+4,y0+4,1,3,c);R(x0+x+1,y0+7,3,1,c)}}else{R(x0+3,y0+4,4,1,c);R(x0+7,y0+3,4,1,c);R(x0+10,y0+4,1,3,c);R(x0+7,y0+7,3,1,c)}}}},
 hazmat:{own:1,long:1,whole:1,hood:1,glove:'#2f3a44',legs:'top',top(R,f,b,L,q){const d=shade(L.top,.7);if(f===0){R(12,12+b,1,9,d);R(14,15+b,3,3,'#2a2620');R(15,16+b,1,1,'#ffd23d')}R(6,20+b,12,1,d);if(f===1){q.BLK(8,12+b,8,8,'#4a525c');q.BLK(9,13+b,2,6,'#7a8694');q.BLK(13,13+b,2,6,'#7a8694')}if(f===2)q.BLK(4,12+b,4,8,'#4a525c');if(f!==1)R(8,17+b,3,3,q.blood)},
  head(R,f,x0,y0,L,q){const c=L.top,d=shade(c,.72),g='#1d2a2e';R(x0+1,y0-2,10,1,c);R(x0,y0-1,12,12,c);R(x0-1,y0+1,14,8,c);R(x0+2,y0-2,5,1,shade(c,1.25));R(x0+1,y0+11,10,1,d);
   if(f===0){R(x0+1,y0+2,10,6,g);R(x0+2,y0+2,8,1,'#5f8088');R(x0+3,y0+5,2,1,'#ffd23d');R(x0+7,y0+5,2,1,'#ffd23d');R(x0+8,y0+3,2,1,'#a8c8cc');R(x0+4,y0+8,4,3,'#4a525c');R(x0+5,y0+9,2,1,'#8a96a2');if(q.n%2)R(x0+2,y0+6,2,2,q.blood)}
   if(f===2){R(x0+6,y0+2,7,6,g);R(x0+6,y0+2,6,1,'#5f8088');R(x0+9,y0+5,2,1,'#ffd23d');R(x0+10,y0+8,3,3,'#4a525c')}if(f===1)R(x0+5,y0-1,2,11,d)}}
};
/* armor (171): the same steel blue as the player's own, over whatever it wears. No outfit without armor has a helmet like this or this blue */
function drawPlate(R,f,b){const c='#4a6078',l='#8fc4f0',d='#2f3f52';R(f===2?7:6,12+b,f===2?10:12,8,c);R(7,12+b,10,1,l);R(6,19+b,12,2,d);if(f<2){R(8,14+b,8,4,shade(c,1.3));R(8,14+b,8,1,l);R(6,12+b,1,8,d);R(17,12+b,1,8,d)}else{R(11,12+b,1,8,d);R(13,14+b,4,1,l)}}
function plateHelm(R,f,x0,y0){const c='#4a6078',l='#8fc4f0',d='#2f3f52';R(x0+1,y0-3,10,1,c);R(x0,y0-2,12,4,c);R(x0-1,y0,14,2,c);R(x0+2,y0-3,6,1,l);R(x0+1,y0-2,3,1,l);R(x0-1,y0+2,14,1,d);
 if(f===0){R(x0-1,y0+3,1,6,d);R(x0+12,y0+3,1,6,d);R(x0+1,y0+3,10,1,l)}if(f===1){R(x0-1,y0+2,14,6,c);R(x0-1,y0+7,14,1,d)}if(f===2){R(x0-1,y0+2,6,6,c);R(x0+4,y0+3,1,6,d);R(x0+7,y0+3,6,1,l)}}
/* what covers a zombie's arms, or anybody's */
const sleeveOf=(k,L)=>{if(k==='player')return sleeve(L);const s=(DRESS[k]||{}).sleeve;return s==='skin'?L.skin:s||L.top};
