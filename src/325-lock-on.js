/* ===== 6b. Auto aim: how a gun that aims itself finds its target =====
   First it turns, at turn radians a second, until the zombie is inside the torch beam, cone to each side. A gun in your hands takes that long whatever is on it.
   In the beam it needs a moment to lock on to a new zombie, longer the farther away it is, and then it stays on it. From a distance some shots go wide.
   Up close there is only the turn. Sight, Steady grip and Headhunter take parts of both away, and a sight with a grip takes both. A second sight halves what the first one leaves.
   Twin sticks and the mouse have none of this, because there the aim, and the misses, are your own.
   near and far are steps (tiles): the delay grows from none at near to t seconds at far. Misses grow from none at safe to the gun's own share, wild in GUNS, at the end of its range. miss turns them all up or down */
const LOCK={near:2,far:8,t:.4,safe:4,miss:1,turn:TAU,cone:35*PI/180,grip:1,own:0};
const turnOf=w=>LOCK.turn*(mod(w,'grip')?LOCK.grip:1);
/* how far the gun has to turn to point at z, less than nothing for the other way round */
const offBy=(p,z)=>{const a=Math.atan2(z.y-p.y,z.x-p.x)-p.ang;return Math.atan2(Math.sin(a),Math.cos(a))};
/* how much of the delay and the misses is left with what is on this gun */
const slack=w=>LOCK.own?[1,.5,0][sightOf(w)]:Math.max(0,1-[0,.5,.75][sightOf(w)]-(mod(w,'grip')?.5:0)-.25*mod(w,'crit'));
const lockTime=(w,d)=>LOCK.t*clamp((d/TS-LOCK.near)/(LOCK.far-LOCK.near),0,1)*slack(w);
const missChance=(w,d)=>{const G=GUNS[w.id];return byHand()||!G.wild?0:LOCK.miss*G.wild*clamp((d/TS-LOCK.safe)/(G.rng-LOCK.safe),0,1)*slack(w)};
/* the zombie to aim at: the one it is on already, until another is clearly closer */
function autoTarget(range){
 const p=S.p,old=S.lock.z;let b=null,bd=range,od=1e9;
 for(const z of S.z){if(z.dead||!targetable(z))continue;const d=hyp(z.x-p.x,z.y-p.y);if(d>=range)continue;
  /* a tube that is about to burst counts as half as far away, so the trick of shooting it early works with one thumb too */
  const e=z.st==='tube'?d/2:d;if(e>=bd&&z!==old)continue;
  if(Math.abs(z.x-S.eye.x-EW/2)>EW/2+4||z.y<S.eye.y-2||z.y>S.eye.y+EH+22||!sees(p.x,p.y,z.x,z.y))continue;if(z===old)od=e;if(e<bd){bd=e;b=z}}
 return od<1e9&&bd>od*.7?old:b;
}
/* turns the gun to the target and never jumps. The wait only starts once the zombie is in the beam. True once it is on it. A zombie that slips behind a corner for a moment is still locked */
function lockOn(T,w,dt){
 const p=S.p,L=S.lock,turn=turnOf(w);if(!T){if(L.z&&(L.lost+=dt)>.4)L.z=null;return false}
 if(L.z!==T){L.z=T;L.t=0;L.on=false}L.lost=0;
 const a=Math.atan2(T.y-p.y,T.x-p.x),o=offBy(p,T),off=Math.abs(o);
 if(!L.on&&off>LOCK.cone&&off>turn*dt){p.ang+=Math.sign(o)*Math.min(turn*dt,off);return false}
 const wait=lockTime(w,hyp(T.x-p.x,T.y-p.y))-L.t;
 if(L.on||wait<=0&&off<=turn*dt){L.on=true;p.ang=a;return true}
 L.t+=dt;p.ang+=o*Math.min(1,dt/Math.max(wait,off/turn));return false;
}
/* how far off the target a shot goes: mostly not at all, and otherwise just past its shoulder */
function wide(w){const T=S.target,d=T?hyp(T.x-S.p.x,T.y-S.p.y):0,m=T?missChance(w,d):0;return m>0&&rnd()<m?(rnd()<.5?-1:1)*(15+rnd()*8)/d:0}
/* what an attachment does for auto aim, for the shop and the cards. The delay shrinks by as much, but only How to play says so */
const aimNote=k=>byHand()?'':LOCK.own&&k==='grip'?' Auto aim turns 50% faster.':LOCK.own&&k==='crit'?'':k==='sight'||k==='grip'?' Auto aim misses 50% less.':k==='crit'?' Auto aim misses 25% less.':'';
/* the same in fewer words, for the shop */
const aimShort=k=>aimNote(k)&&(LOCK.own&&k==='grip'?', aim turns 50% faster':`, misses -${k==='crit'?25:50}%`);
