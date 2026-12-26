/* ===== Diagonal walls. Where a round room's wall tiles climb in steps, the wall runs straight across the corners instead. Looks only: the tiles still decide who can walk where =====
   A slant sits at floor tile d in the crook of two wall tiles: H above or below it, V beside it. t 1: the wall is on the far side, so you see its face. t -1: it is on the near side, so you see its top.
   h 1: V is to the left. step: the stairs go on, so V loses a corner to the floor as well. fill: false where only V changes. It is drawn one column of pixels at a time, 45 degrees each */
const solidAt=(x,y)=>{const c=at(x,y);return c!==','&&c!=='W'&&!walk(c)},openAt=(x,y)=>walk(at(x,y))&&!gap(x,y);
/* a wall tile that only touches the floor with its tip. Behind a slant, the ground outside shows there */
const tipOnly=(x,y)=>solidAt(x,y)&&![[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>walk(at(x+a,y+b))||at(x+a,y+b)==='W');
const outAt=(x,y)=>at(x,y)===','||tipOnly(x,y);
function slants(){
 const l=[];if(MP.woods||MP.rail)return l;
 for(let y=1;y<ROWS-1;y++)for(let x=1;x<COLS-1;x++){if(!openAt(x,y))continue;
  for(const t of[1,-1])for(const h of[1,-1]){const Hy=y-t,Vx=x-h;if(!solidAt(x,Hy)||!solidAt(Vx,y)||(!solidAt(Vx,Hy)&&at(Vx,Hy)!==','))continue;
   const step=openAt(Vx,y+t),jog=openAt(x+h,Hy),tip=outAt(Vx,Hy),out=outAt(x,Hy-t);if(!(step||jog)||!(tip||out))continue;
   l.push({x,y,t,h,Hy,Vx,step,tip,out,fill:true});
   /* a jog of one tile in a straight wall loses its outer corner too */
   if(jog&&openAt(x+h,Hy-t)&&solidAt(x,Hy-t))l.push({x:x+h,y:Hy,t,h,Hy:Hy-t,Vx:x,step:true,tip:out,out:false,fill:false})}}
 return l;
}
/* the pixel column j steps away from the crook, in d and H, or in V */
const colD=(s,j)=>s.h>0?s.x*TS+j:s.x*TS+23-j,colV=(s,j)=>s.h>0?s.x*TS-1-j:(s.x+1)*TS+j;
/* the parts of V that are floor now, as rectangles */
const slantFloor=s=>{const o=[];if(s.step)for(let j=0;j<12;j++)o.push(s.t>0?[colV(s,j),s.y*TS+13+j,1,11-j]:[colV(s,j),s.y*TS,1,11-j]);return o.filter(q=>q[3]>0)};
const within=(g,l,fn)=>{if(!l.length)return;g.save();g.beginPath();for(const q of l)g.rect(...q);g.clip();fn();g.restore()};
/* before anything lies on the floor: the ground behind the corners, and the floor in front of them */
function slantBase(K,l,ground){
 for(const s of l){if(s.fill&&s.tip&&at(s.Vx,s.Hy)!==',')ground(s.Vx,s.Hy);
  if(s.out&&s.fill)within(K.g,[...Array(12)].map((_,j)=>[colD(s,j),s.Hy*TS,1,TS]),()=>ground(s.x,s.Hy));
  if(s.fill&&s.t>0&&!s.step&&s.tip)within(K.g,[[s.Vx*TS,s.y*TS,TS,10]],()=>ground(s.Vx,s.y));
  within(K.g,slantFloor(s),()=>MP.floor(K,roomOf(s.x,s.y),s.Vx*TS,s.y*TS,s.Vx,s.y))}
}
/* a far wall's face, moved down or up column by column. face draws one straight tile of it */
function slantFace(K,l,face){
 for(const s of l){if(s.t<0)continue;
  for(let j=0;j<12;j++){const c=colD(s,j),d=12-j;if(s.fill)within(K.g,[[c,s.Hy*TS-30,1,2*TS+60]],()=>{K.g.translate(0,d);face(s.x,s.Hy)});
   if(s.step){const v=colV(s,j);within(K.g,[[v,s.y*TS-40,1,2*TS+40]],()=>{K.g.translate(0,j-11);face(s.Vx,s.y)})}}
  /* the two sides of a round room catch the light differently */
  for(let j=0;j<12;j++){const q=s.h>0?'#0000001c':'#fff0d00c';if(s.fill)K.R(colD(s,j),s.Hy*TS-8+12-j,1,32,q);if(s.step)K.R(colV(s,j),s.y*TS-19+j,1,32,q)}}
}
/* a near wall's top, and under it the outside of the building */
function slantTop(K,l,sky){
 for(const s of l){if(s.t>0)continue;const W=MP.walls[roomOf(s.x,s.y)],y=s.y*TS,up=sky(s.x,s.Hy),lit=up?'#c2c9d0':shade(W,1.35),top=up?'#8d969f':shade(W,.62);
  const pile=(c,f,out,end,x)=>{const{R}=K;R(c,f,1,2,lit);if(out){R(c,f+2,1,5,top);R(c,f+7,1,1,'#0d0b10');R(c,f+8,1,16,'#1c1a1f');within(K.g,[[c,f+8,1,16]],()=>outer(K,x*TS,f+8,x));R(c,f+8,1,2,'#0006');R(c,f+22,1,2,'#0007')}else R(c,f+2,1,Math.max(0,end-f-2),shade(W,.5))};
  for(let j=0;j<12;j++){if(s.fill)pile(colD(s,j),y+12+j,s.out,y+TS+3,s.x);pile(colV(s,j),y+11-j,s.tip,y+TS,s.Vx)}
  if(up)for(let j=0;j<12;j++)for(const[c,f,go]of[[colD(s,j),y+12+j,s.fill],[colV(s,j),y+11-j,s.step]])if(go){const q=j===6;K.R(c,f-8,1,q?10:4,'#0d0b10');if(!q)K.R(c,f-7,1,2,'#a3acb4');else K.R(c,f-7,1,9,'#d2d8dd')}}
}
/* the columns of a wall tile that no slant takes, as rectangles from y with height h */
const straight=(l,x,y,Y,h)=>{const c=new Set(Array.from({length:TS},(_,i)=>x*TS+i));for(const q of l)for(let j=0;j<12;j++){if(q.fill&&q.x===x&&q.Hy===y)c.delete(colD(q,j));if(q.step&&q.Vx===x&&q.y===y)c.delete(colV(q,j))}return[...c].map(a=>[a,Y,1,h])};
const slanted=(l,x,y)=>l.some(q=>(q.fill&&q.x===x&&q.Hy===y)||(q.step&&q.Vx===x&&q.y===y));
