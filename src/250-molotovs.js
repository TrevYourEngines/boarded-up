/* ===== 5i. Molotovs. One card trades your grenades for them. The fire doesn't hurt you ===== */
const FIRE=40;
function ignite(x,y){const l=6;S.fire.push({n:0,x,y,t:l,l,r:FIRE*(has('bang')?1.5:1)});S.shake=Math.max(S.shake,4);sfx('glass');burst(x,y,6,18,['#ffd86b','#ff8a2a','#c8401a'],90,2);for(const s of S.oil)if(hyp(s.x-x,s.y-y)<FIRE+20)s.f=2.5}
function stepFire(dt){
 for(const f of S.fire){f.t-=dt;for(const z of S.z)if(!z.dead&&targetable(z)&&hyp(z.x-f.x,(z.y-f.y)*1.25)<f.r){z.fire=1.2;z.by=f}}
 keep(S.fire,running);
 for(const z of S.z){if(z.dead||!(z.fire>0))continue;z.fire-=dt;z.fireT=(z.fireT||0)+dt;if(z.fireT>=.25){z.fireT=0;hurtZ(z,16+6*S.round,{arc:9,pay:false,by:z.by})}}
}
const flame=(x,y,h,i)=>{const k=(S.t*11+i*1.7|0)&3;g.fillStyle='#d8481a';g.fillRect(x-3,y-h-k,7,h+k);g.fillStyle='#ff8a2a';g.fillRect(x-2,y-h+3-k,5,h-3+k);g.fillStyle='#ffd86b';g.fillRect(x-1,y-(h>>1)-(k>>1),3,(h>>1)+(k>>1))};
function drawFire(ox,oy){for(const f of S.fire){const q=Math.min(1,f.t,(f.l-f.t)*5+.3),R=f.r*q,x=f.x-ox|0,y=f.y-oy|0;if(x<-60||x>VW+60||y<-60||y>VH+60)continue;
 g.globalAlpha=.7;g.fillStyle='#1a0d0a';g.beginPath();g.ellipse(x,y,R,R*.78,0,0,TAU);g.fill();g.globalAlpha=.45;g.fillStyle='#c8401a';g.beginPath();g.ellipse(x,y,R*.8,R*.6,0,0,TAU);g.fill();g.globalAlpha=1;
 for(let i=0;i<17;i++){const a=i*2.4,d=R*.92*Math.sqrt((i+.5)/17);flame(x+Math.cos(a)*d|0,y+Math.sin(a)*d*.76|0,7+(i*5)%7,i)}}}
