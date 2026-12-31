/* ===== 4b. Zombies on the stairs, on maps with more than one floor =====
   A flight is two tiles long. A zombie walks to its far end, changes floors there, and walks the whole flight on the other side too.
   Stairs going down: it sinks behind the edge of the floor, and coming up its head shows first.
   Stairs going up: it climbs out of sight under the ceiling, and coming down its legs show first.
   z.out is the flight it is coming off, z.dip the one it is drawn on, and z.hop how far it is drawn above its place on the floor. */
const FLIGHT=2*TS,flightAt=(x,y)=>LINKS.find(l=>Math.abs(x-l.x)<1.5*TS&&y>=l.top&&y<l.top+FLIGHT);
/* 0 on the landing, 1 at the far end, as near to the wall as a zombie gets */
const upFlight=(l,y)=>clamp((l.d>0?l.top+FLIGHT-y:y-l.top)/(FLIGHT-8),0,1);
const RISE=12,SINK=40;
/* the height moves gently for a zombie that steps on or off at the side */
function stairPose(z,dt){
 const l=flightAt(z.x,z.y),k=l?upFlight(l,z.y):0,to=l?k*k*(l.d>0?RISE:-SINK):0,h=z.hop||0;
 if(l)z.dip=l;z.hop=dt?h+clamp(to-h,-150*dt,150*dt):to;if(!l&&Math.abs(z.hop)<.5){z.hop=0;z.dip=null}
}
/* true while the stairs decide where a zombie goes */
function useStairs(z,dt){
 if(!LINKS.length)return false;stairPose(z,dt);if(z.stun>0)return false;
 const p=S.p,i=tile(z.x,z.y),j=LINK[i],v=Math.max(z.sp,40)*dt;
 if(j>=0&&FLOW[j]>=0&&FLOW[j]<FLOW[i]){
  const l=flightAt(z.x,z.y);z.out=null;z.atk=0;z.stuck=0;z.kx=z.ky=0;
  /* nobody sees it leave when you are on another floor, so it doesn't lose time there */
  if(l.f===floorAt(p.y)&&upFlight(l,z.y)<.97){z.y-=l.d*v;face(z,0,-l.d);z.anim+=dt*(4+z.sp/12);resolve(z);return true}
  travel(z,i);z.y+=l.d*(FLIGHT+4);resolve(z);z.out=flightAt(z.x,z.y);z.hop=0;stairPose(z);face(z,0,z.out.d);return true}
 const l=z.out;if(!l)return false;
 /* off the stairs, or you went another way: hunt like any other */
 if(flightAt(z.x,z.y)!==l||FLOW[i+l.d*COLS]>FLOW[i]){z.out=null;return false}
 if(z.atk>0||hyp(p.x-z.x,p.y-z.y)<TS*.9)return false;
 z.kx=z.ky=0;z.stuck=0;face(z,0,l.d);
 for(const o of S.z)if(o!==z&&!o.dead&&o.out===l&&Math.abs(o.x-z.x)<10){const a=(o.y-z.y)*l.d;if(a>0&&a<12)return true}
 z.y+=l.d*v;z.anim+=dt*(4+z.sp/12);return true;
}
/* what the floor or the ceiling hides: draw between these two lines only. True if it clipped, so the caller restores */
function stairClip(l,oy){if(!l)return false;g.save();g.beginPath();if(l.d>0)g.rect(0,l.top-oy,VW,VH*2+200);else g.rect(0,-200,VW,l.top+FLIGHT-oy+200);g.clip();return true}
const hiddenAt=(z,y)=>!!z.dip&&(z.dip.d>0?y<z.dip.top:y>=z.dip.top+FLIGHT);
