/* ===== 5o. Play in Holdout's places. One hazard each, and it is only there to give the power switch something to do.
   The water, the fog and the glass are Night shift's own, with other numbers. ===== */
function stepPlace(dt){stepFlood(dt);stepWoods(dt);if(MP.track)stepTrack(dt);if(MP.tower)stepTower(dt)}
/* how much of the floor the water takes this round. The pumps leave a few puddles */
const waterTop=()=>S.power?.2:Math.min(.5,.24+.03*S.round);
/* elevators that can open: only in rooms you have reached, and in Holdout only until the power locks them */
const liftsOn=()=>!S.M.deep&&S.power?[]:MP.lifts.map((_,i)=>i).filter(i=>S.rooms[roomOf(MP.lifts[i][0],MP.lifts[i][1]+1)]);
/* the loose wagon. track: the middle of the line, then the first row of the yard and the row its south wall is on */
const inYard=e=>!MP.track||roomOf(e.x/TS|0,e.y/TS|0)===roomOf(MP.track[0],MP.track[1]);
function stepTrack(dt){
 const[c,a]=MP.track;if(S.trackT===undefined)S.trackT=9;
 if(S.phase==='fight'&&S.rooms[roomOf(c,a)]&&!S.carts.length&&(S.trackT-=dt)<=0){const t=S.power?2.7:1.35;S.trackT=13+rnd()*6;S.carts.push({x:c*TS,y:a*TS-50,t,T:t,hit:false});if(inYard(S.p))sfx('whistle')}
 stepCarts(dt);
}
