/* ===== 5f. Gun mods and headshots. Each mod stays on the gun it was put on, and goes when that gun goes. ===== */
const critChance=(w=S.guns[S.cur])=>.05+(GUNS[w.id].crit||0)+.05*sightOf(w)+.1*mod(w,'crit');
const dark=()=>!!S.job&&S.job.k==='power'&&!S.job.done;
/* how far a gun fires, in pixels. A first sight adds 30% and a second one 60%. Fog lets no sight see farther than another. With the lights out you only aim at what your own light reaches */
const rangeOf=G=>Math.min(sight()*(mod(S.guns[S.cur],'sight')?1.25:1),TS*(dark()||lightsOut()?Math.min(dark()?5:4,G.rng):G.rng*(1+.3*sightOf(S.guns[S.cur]))));
const spreadOf=G=>(G.spread||0)*(mod(S.guns[S.cur],'grip')?.5:1);
/* a grip has nothing to narrow on an accurate gun, so it settles faster between shots. Twin sticks and the mouse turn by themselves, so there every grip adds a tenth to the pace in place of auto aim's faster turn */
const steadied=w=>mod(w,'grip')?1+(GUNS[w.id].steady?.15:0)+(byHand()?.1:0):1;
/* seconds a gun needs to reload. With a double mag, every second reload only turns it round */
const reloadOf=w=>GUNS[w.id].rel*(S.perks.Q?.5:1)*(mod(w,'dmag')&&!w.turned?1/3:1);
/* one roll for each zombie a shot hits. In Holdout only bought attachments raise it */
function headshot(z){
 if(rnd()>=critChance()||z.plate>0)return 1;burst(z.x,z.y,22,6,['#ffe36b','#fff6c8'],70);
 if(S.t-(S.headT||-9)>.5){S.headT=S.t;float(z.x,z.y-34,'HEADSHOT','#ffe36b')}return mod(S.guns[S.cur],'sight')&&mod(S.guns[S.cur],'crit')?3:2;
}
