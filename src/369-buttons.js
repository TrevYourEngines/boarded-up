/* ===== 9a2. Button faces: small pictures, drawn once, that fit a button of any size =====
   A frame with cut corners and a lit top edge, light along the top and shade along the bottom that fade in dots,
   and wood grain with nails for the main ones. One dot is 2 screen pixels, finer than the game's own, so small buttons
   have room for shading. A new kind of button needs a row here: its color, wood or not, and what else wears it. */
const SKINS={wood:['#a8763a',1,''],steel:['#333d52',0,''],teal:['#22566a',0,''],red:['#8f2f26',0,'#ov .go.sure'],slate:['#1f2531',0,'#ov .set,#ov .run,#ov .opt button:not(.sw),#ov .maps button']};
function drawFaces(){
 const P=2,css=[],url=(w,h,f)=>{const c=mkc(w*P,h*P),g=c.getContext('2d');f((x,y,a,b,q)=>{g.fillStyle=q;g.fillRect(x*P,y*P,a*P,b*P)});return`url(${c.toDataURL()})`};
 for(const k in SKINS){const[q,wood,also]=SKINS[k],r=seeded(k.length*7),L=shade(q,1.45),M=shade(q,1.2),D=shade(q,.72),DD=shade(q,.5);
  const frame=on=>url(15,15,R=>{const O=on?'#ffd257':INK;R(2,0,11,15,O);R(0,2,15,11,O);R(1,1,13,13,O);R(2,1,11,13,INK);R(1,2,13,11,INK);R(3,2,9,11,q);R(2,3,11,9,q);R(3,2,9,1,L);R(2,3,1,9,M);R(12,3,1,9,D);R(3,12,9,1,DD);R(2,3,1,1,L)});
  const top=url(16,4,R=>{for(let x=0;x<16;x++)for(let y=0;y<4;y++)if((3-y)*5>BAY[(x&3)+(y&3)*4])R(x,y,1,1,M)});
  const low=url(16,9,R=>{for(let x=0;x<16;x++)for(let y=0;y<9;y++)if(y*2.4>BAY[(x&3)+(y&3)*4])R(x,y,1,1,D);R(0,8,16,1,DD)});
  const grain=wood?url(64,24,R=>{for(let i=0;i<26;i++){const y=r()*24|0,x=r()*50|0,n=6+r()*20|0;R(x,y,n,1,shade(q,r()<.5?.86:1.1));if(r()<.4)R(x+n,y+1,4,1,shade(q,.86))}for(const[x,y]of[[18,7],[47,17]]){R(x,y,6,3,shade(q,.8));R(x+1,y+1,4,1,shade(q,.62))}}):url(16,16,R=>{for(let i=0;i<14;i++)R(r()*16|0,r()*16|0,1,1,shade(q,r()<.5?.9:1.12))});
  const nail=url(4,4,R=>{R(0,1,4,3,DD);R(0,0,3,3,'#8b93a3');R(0,0,2,1,'#dfe5ee');R(2,2,1,1,'#4a505c')});
  const nails=l=>l.map(p=>nail+' '+p+' no-repeat,').join(''),bg=n=>`background:${n}${top} 0 0 repeat-x,${low} 0 100% repeat-x,${grain} 0 0,${q} padding-box;background-clip:padding-box`;
  const all=(tail='')=>['#ov .go.f-'+k,...also?also.split(/,(?=#)/):[]].map(e=>e+tail).join();
  css.push(`${all()}{border:8px solid transparent;border-image:${frame(0)} 8 / 8px stretch;${bg(wood?nails(['6px 50%','calc(100% - 6px) 50%']):'')};box-shadow:none;image-rendering:pixelated}${all('[aria-pressed=true]')}{border-image-source:${frame(1)};outline:0}`);
  if(wood)css.push(`#ov .go.main{${bg(nails(['8px 8px','calc(100% - 8px) 8px','8px calc(100% - 12px)','calc(100% - 8px) calc(100% - 12px)']))}}`)}
 const s=document.createElement('style');s.textContent=css.join('');document.head.append(s);
}
drawFaces();
