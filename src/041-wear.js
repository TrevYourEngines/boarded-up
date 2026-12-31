/* ===== 2b. What the player can wear. Every part is drawn from the front (f 0), the back (1) and the side (2, facing right).
   b is how far the walk has moved the body down. Looks never change the rules. ===== */
/* a female body is narrower, most of all at the waist. This wraps the brush, so every top fits both */
const slim=(R,f,b)=>(x,y,w,h,c)=>{for(let i=0;i<h;i++){const r=y+i-b,waist=r>15&&r<19,l=Math.max(x,f===2?waist?9:8:waist?8:7),e=Math.min(x+w,f===2?waist?16:17:waist?16:17);if(e>l)R(l,y+i,e-l,1,c)}};
const LEATHER='#3b2a22',WHITE='#ece7dc',BELT='#2a2320';
/* what covers the arms: a tank top leaves them bare */
const sleeve=L=>L.cut==='Tank top'?L.skin:L.top;
/* everything but the plain jacket, which is in drawChar */
function drawTop(R,T,f,b,L){
 const c=L.top,d=shade(c,.66),h=shade(c,1.35),y=12+b,k=L.cut;
 if(k==='Raincoat')T(c,6,y,12,13);
 if(k==='Hoodie'){
  if(f===0){R(8,y,8,2,d);R(10,y,4,1,shade(c,.45));R(10,y+2,1,3,WHITE);R(13,y+2,1,3,WHITE);R(8,y+6,8,3,shade(c,.82));R(8,y+6,8,1,d)}
  if(f===2){R(10,y+6,6,3,shade(c,.82));R(10,y+6,6,1,d);R(14,y+1,1,3,WHITE)}
  R(6,y+9,12,1,d);
 }
 if(k==='Plaid shirt'){
  for(const i of[2,6])R(6,y+i,12,1,d);for(const x of[7,11,15])R(x,y,1,9,d);R(6,y+4,12,1,h);R(9,y,1,9,h);R(13,y,1,9,h);
  if(f===0){R(9,y,2,1,h);R(13,y,2,1,h);R(11,y,2,2,L.skin)}R(6,y+9,12,1,BELT);
 }
 if(k==='Tank top'){
  if(f===0){R(6,y,3,2,L.skin);R(15,y,3,2,L.skin);R(10,y,4,2,L.skin);R(10,y+2,4,1,d)}
  if(f===1){R(6,y,3,3,L.skin);R(15,y,3,3,L.skin);R(10,y,4,1,L.skin)}
  if(f===2){R(6,y,4,2,L.skin);R(14,y,3,1,L.skin)}R(6,y+9,12,1,BELT);
 }
 if(k==='Leather vest'){const l=shade(LEATHER,1.5);
  if(f===0){R(6,y,4,9,LEATHER);R(14,y,4,9,LEATHER);R(9,y,1,9,l);R(14,y,1,9,l);R(7,y+3,1,1,'#c9cfd8');R(16,y+3,1,1,'#c9cfd8');R(6,y+9,12,1,BELT);R(11,y+9,2,1,'#c9cfd8')}
  if(f===1){R(6,y,12,9,LEATHER);R(7,y,10,1,l);R(9,y+3,6,4,WHITE);R(10,y+4,1,1,LEATHER);R(13,y+4,1,1,LEATHER);R(11,y+6,2,1,LEATHER)}
  if(f===2){R(6,y,8,9,LEATHER);R(13,y,1,9,l);R(6,y+9,12,1,BELT)}
 }
 if(k==='Raincoat'){
  R(6,y,12,1,h);R(6,y+12,12,1,d);
  if(f===0){R(11,y+1,1,12,d);R(8,y,8,2,d);R(10,y,4,1,shade(c,.45));for(let i=0;i<3;i++)R(12,y+3+i*3,1,1,WHITE);R(7,y+8,3,1,d);R(14,y+8,3,1,d);R(7,y+3,1,4,h)}
  if(f===1){R(11,y+7,1,6,d);R(7,y+3,1,6,h)}if(f===2){R(15,y+1,1,12,d);R(10,y+8,3,1,d);R(8,y+3,1,5,h)}
 }
 if(k==='Police vest'){const v='#26324a',l='#43536f';
  if(f===2){R(7,y+1,9,7,v);R(7,y+1,9,1,l);R(9,y+3,5,2,WHITE)}else{R(7,y,2,2,v);R(15,y,2,2,v);R(7,y+1,10,7,v);R(7,y+1,10,1,l);if(f)R(8,y+3,8,2,WHITE);else{R(13,y+3,2,2,'#ffd257');R(8,y+3,3,1,WHITE);R(8,y+6,3,1,l);R(13,y+6,3,1,l)}}
  R(6,y+9,12,1,'#14161d');
 }
 const P=L.pack;if(P){
  if(f===0){R(8,y+1,1,6,shade(P,.8));R(15,y+1,1,6,shade(P,.8))}
  if(f===1){T(P,7,y,10,9);R(8,y+4,8,4,shade(P,.78));R(11,y+4,2,2,'#c7a24a');R(8,y+1,8,1,shade(P,1.3))}
 }
 if((k==='Hoodie'||k==='Raincoat')&&f===1){R(8,y-1,8,4,shade(c,.84));R(9,y+2,6,1,d)}
}
/* the hood hangs behind the neck, and a backpack sits outside the body, so these skip the slim brush */
function drawBehind(R,T,f,b,L){
 if(f!==2)return;const P=L.pack,y=12+b;
 if(P){T(P,4,y,5,9);R(4,y+4,4,3,shade(P,.78))}
 if(L.cut==='Hoodie'||L.cut==='Raincoat'){R(5,y-1,5,4,shade(L.top,.84));R(5,y+2,4,1,shade(L.top,.62))}
}
/* a beard takes the color of the hair */
function drawBeard(R,x0,y0,f,L){
 const k=L.beard,H=L.hair,S=L.skin;if(f===1||!k||k==='None')return;
 const mouth=(c)=>f?R(x0+9,y0+9,3,1,c):R(x0+4,y0+9,4,1,c);
 if(k==='Stubble'){const c=shade(S,.8);if(f){R(x0+5,y0+8,7,2,c);R(x0+4,y0+7,2,2,c)}else{R(x0,y0+7,1,2,c);R(x0+11,y0+7,1,2,c);R(x0+1,y0+8,10,2,c);R(x0+5,y0+8,2,1,S)}mouth(shade(S,.5))}
 if(k==='Mustache'){if(f){R(x0+8,y0+8,4,1,H);R(x0+8,y0+9,1,1,H)}else{R(x0+3,y0+8,6,1,H);R(x0+2,y0+9,2,1,H);R(x0+8,y0+9,2,1,H)}}
 if(k==='Beard'){const h=shade(H,1.3);if(f){R(x0+4,y0+6,2,3,H);R(x0+5,y0+8,7,3,H);R(x0+6,y0+9,1,1,h)}else{R(x0,y0+6,1,4,H);R(x0+11,y0+6,1,4,H);R(x0+1,y0+8,10,3,H);R(x0+2,y0+11,8,1,shade(H,.8));R(x0+2,y0+9,1,1,h);R(x0+9,y0+9,1,1,h)}mouth(shade(S,.62))}
}
/* glasses and the like. They go over the hair and under the hat */
function drawWorn(R,x0,y0,f,k){
 const D='#3a3340',LENS='#bfe0ea';
 if(k==='Glasses'){if(f===0){R(x0,y0+4,12,1,D);for(const x of[2,7]){R(x0+x,y0+5,3,2,LENS);R(x0+x+1,y0+5,1,2,'#2b1c14');R(x0+x,y0+7,3,1,D)}for(const x of[1,5,6,10])R(x0+x,y0+5,1,2,D)}if(f===2){R(x0+3,y0+4,9,1,D);R(x0+8,y0+5,3,2,LENS);R(x0+9,y0+5,1,2,'#2b1c14');R(x0+8,y0+7,3,1,D);R(x0+7,y0+5,1,2,D);R(x0+11,y0+5,1,2,D)}}
 if(k==='Sunglasses'){if(f===0){R(x0,y0+4,12,1,'#17151c');R(x0+1,y0+5,4,2,'#17151c');R(x0+7,y0+5,4,2,'#17151c');R(x0+2,y0+5,1,1,'#6f7f9c');R(x0+8,y0+5,1,1,'#6f7f9c')}if(f===2){R(x0+3,y0+4,9,1,'#17151c');R(x0+7,y0+5,5,2,'#17151c');R(x0+9,y0+5,1,1,'#6f7f9c')}}
 if(k==='Eyepatch'){R(x0,y0+3,12,1,'#17151c');if(f===0){R(x0+6,y0+4,5,3,'#17151c');R(x0+7,y0+7,3,1,'#17151c');R(x0+7,y0+4,1,1,'#4a4654')}if(f===2){R(x0+7,y0+4,4,3,'#17151c');R(x0+8,y0+7,2,1,'#17151c')}}
 if(k==='Bandana'){const c='#a83a34',d='#7a2622';
  if(f===0){R(x0,y0+7,12,4,c);R(x0,y0+7,12,1,'#cf5a49');R(x0+2,y0+11,8,1,c);R(x0+4,y0+12,4,1,d);for(const[x,y]of[[2,9],[5,8],[8,9],[5,10]])R(x0+x,y0+y,1,1,WHITE)}
  if(f===1){R(x0,y0+7,12,2,c);R(x0+4,y0+7,4,3,d);R(x0+3,y0+10,2,3,c);R(x0+7,y0+10,2,3,c)}
  if(f===2){R(x0,y0+7,12,2,c);R(x0+5,y0+7,7,4,c);R(x0+5,y0+7,7,1,'#cf5a49');R(x0+7,y0+11,4,1,d);R(x0+7,y0+9,1,1,WHITE);R(x0+10,y0+9,1,1,WHITE);R(x0-2,y0+7,2,2,d);R(x0-2,y0+9,1,3,c)}}
}
/* the styles that came later than drawHair's own */
const MOREHAIR={
 Ponytail(R,x0,y0,f,H,Hl,Hd){drawHair(R,x0,y0,f,H,'Short');const t='#c8453a';
  if(f===0){R(x0+12,y0+1,2,2,t);R(x0+12,y0+3,3,7,H);R(x0+13,y0+3,1,5,Hl)}
  if(f===1){R(x0+4,y0+2,4,2,t);R(x0+4,y0+4,4,10,H);R(x0+5,y0+4,1,8,Hl);R(x0+5,y0+14,2,1,Hd)}
  if(f===2){R(x0-2,y0+1,2,3,t);R(x0-5,y0+2,3,4,H);R(x0-5,y0+5,3,7,H);R(x0-4,y0+3,1,7,Hl);R(x0-4,y0+12,2,1,Hd)}},
 Braids(R,x0,y0,f,H,Hl,Hd){drawHair(R,x0,y0,f,H,'Short');const br=(x,y,n)=>{for(let i=0;i<n;i++){R(x,y+i*2,2,2,i&1?Hd:H);R(x+(i&1),y+i*2,1,1,Hl)}R(x,y+n*2,2,1,'#ffd257');R(x,y+n*2+1,2,1,H)};
  if(f===0){R(x0-1,y0+2,2,3,H);R(x0+11,y0+2,2,3,H);br(x0-1,y0+5,4);br(x0+11,y0+5,4)}if(f===1){R(x0+5,y0,1,9,Hd);br(x0+1,y0+8,3);br(x0+9,y0+8,3)}if(f===2){R(x0+1,y0+5,3,2,H);br(x0+1,y0+6,4)}},
 Afro(R,x0,y0,f,H,Hl,Hd){
  R(x0,y0-6,12,2,H);R(x0-2,y0-5,16,4,H);R(x0-3,y0-3,18,f?6:5,H);
  if(f===0){R(x0-3,y0+2,3,6,H);R(x0+12,y0+2,3,6,H);R(x0-2,y0+8,2,1,Hd);R(x0+12,y0+8,2,1,Hd)}
  if(f===1){R(x0-3,y0+2,18,7,H);R(x0-1,y0+9,14,2,Hd)}
  if(f===2){R(x0-3,y0+2,8,6,H);R(x0-2,y0+8,6,2,Hd)}
  for(const[x,y]of[[1,-4],[5,-5],[9,-4],[-1,-2],[3,-2],[7,-2],[11,-2]])R(x0+x,y0+y,1,1,Hl);if(f===1)for(const[x,y]of[[1,2],[5,1],[9,2],[3,5],[7,5]])R(x0+x,y0+y,1,1,Hl)},
 'Slicked back'(R,x0,y0,f,H,Hl,Hd){
  if(f===0){R(x0+1,y0-1,10,3,H);R(x0,y0,1,5,H);R(x0+11,y0,1,5,H);for(const x of[2,5,8])R(x0+x,y0-1,1,2,Hl);R(x0+4,y0+1,1,1,Hd);R(x0+7,y0+1,1,1,Hd)}
  if(f===1){R(x0+1,y0-1,10,1,H);R(x0,y0,12,10,H);for(const x of[2,5,8])R(x0+x,y0,1,8,Hl);for(const x of[3,7,10])R(x0+x,y0+3,1,7,Hd)}
  if(f===2){R(x0+1,y0-1,9,1,H);R(x0-1,y0,12,2,H);R(x0-1,y0+2,5,7,H);R(x0+2,y0,7,1,Hl);R(x0-1,y0+4,3,1,Hl);R(x0,y0+6,3,1,Hd)}}};
/* hats that take a color, with the one each has by itself */
const HATCOL={Cap:'#2f4a7c',Beanie:'#57a079',Headband:'#c8453a',Helmet:'#5d6a7c','Bucket hat':'#b5a273'};
/* these leave the hair on top as it is */
const OPENHAT=['None','Headband','Crown'];
function drawHat2(R,x0,y0,f,hat,c){
 const d=shade(c,.68),h=shade(c,1.35);
 if(hat==='Headband'){R(x0,y0+2,12,2,c);R(x0+1,y0+2,7,1,h);if(f===1){R(x0+5,y0+2,2,2,d);R(x0+3,y0+4,2,4,c);R(x0+7,y0+4,2,3,d)}if(f===2){R(x0-2,y0+2,2,2,d);R(x0-4,y0+4,2,3,c);R(x0-2,y0+4,1,4,c)}}
 if(hat==='Helmet'){
  R(x0+1,y0-4,10,1,c);R(x0-1,y0-3,14,6,c);R(x0+1,y0-3,6,1,h);
  if(f===0){R(x0+5,y0-4,2,6,WHITE);R(x0-1,y0+2,14,1,d);R(x0-1,y0+3,1,6,c);R(x0+12,y0+3,1,6,c);R(x0,y0+8,1,2,'#17151c');R(x0+11,y0+8,1,2,'#17151c')}
  if(f===1){R(x0-1,y0+3,14,5,c);R(x0,y0+8,12,1,d);R(x0+5,y0-4,2,12,WHITE)}
  if(f===2){R(x0-1,y0+3,6,5,c);R(x0,y0+8,5,1,d);R(x0+5,y0+2,8,1,d);R(x0-1,y0-1,13,1,WHITE);R(x0+5,y0+8,1,2,'#17151c')}}
 if(hat==='Bucket hat'){R(x0+1,y0-4,10,5,c);R(x0+2,y0-4,6,1,h);R(x0+1,y0-1,10,1,d);R(x0-1,y0,14,2,c);R(x0-2,y0+1,16,2,c);R(x0-2,y0+2,16,1,d);R(x0-1,y0+1,5,1,h)}
 if(hat==='Crown'){const G='#e8b830',L='#ffe58a',D='#b07f14';R(x0,y0-2,12,4,G);R(x0,y0-2,12,1,L);R(x0,y0+1,12,1,D);for(const x of[0,5,10]){R(x0+x,y0-5,2,3,G);R(x0+x,y0-5,1,2,L)}R(x0+3,y0-3,1,1,G);R(x0+8,y0-3,1,1,G);R(x0+5,y0-1,2,2,'#c8302c');if(f!==1){R(x0+2,y0-1,1,2,'#3f7fc0');R(x0+9,y0-1,1,2,'#3f7fc0')}}
}
/* the colors and names of a look, ready for drawChar */
const lookOf=o=>{const v=k=>OPT[k][o[k]];return{...Object.fromEntries(Object.keys(OPT).map(k=>[k,v(k)])),boot:'#2e2119'}};
/* one still picture of a look, for the character screen */
const lookPic=(o,f=0)=>{const L=lookOf(o);return form(sprite(30,40,R=>drawChar((x,y,w,h,q)=>R(x+3,y+9,w,h,q),'player',f,0,L,L.hat)))};
