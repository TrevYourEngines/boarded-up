/* ===== 11. Loop ===== */
let acc=0,prev=performance.now(),manual=false,ticks=0;
/* Full speed only while playing. A paused game is drawn once, and the menus tick at 12 frames a second, or at full speed while the start screen slides. */
function frame(now){requestAnimationFrame(frame);if(!document.hidden){padTick(now);airTick(now)}const d=Math.min(.1,(now-prev)/1000);prev=now;if(document.hidden||manual||CW<2)return;
 if(mode==='play'){acc+=d;let n=0;while(acc>=DT&&n++<6&&mode==='play'){step();acc-=DT}if(n>6)acc=0;if(!(ticks++%4)||mode!=='play')hud();render();return}
 if(mode==='scene'){stepScene(d);if(mode==='scene')render();return}
 if(mode==='dead'){if(now-deadAt<1000){if(now-deadAt<300){S.shake=Math.max(0,S.shake-d*22)}render()}else if(dirty){dirty=false;render()}return}
 if((mode==='pause'||mode==='cards'||mode==='shop'||mode==='risk'||mode==='camp'||mode==='end')&&dirty){dirty=false;render();return}
 if(now-artT>83||(scr==='title'||scr==='pick')&&moving()){artT=now;if(scr==='title'||scr==='pick')drawArt(now);else if(scr==='look')drawPrev(now)}}
/* build the two room pictures while the start screen is up, so Play is instant */
let warmT=[];
function warm(wait=250){warmT.forEach(clearTimeout);warmT=[0,1].map(i=>setTimeout(()=>{if(mode==='title'){light(i);bg(i)}},wait+i*450))}
document.body.classList.toggle('left',CFG.left);document.body.classList.toggle('twin',CFG.twin);pastAch();newGame();screen('title');resize();hud();warm();requestAnimationFrame(frame);
window.__game={scenes(on){sceneOff=!on},playScene,stepScene,sceneTap,get SCENE(){return SCENE},FOLK,lookOut,get campView(){return campView},campTap,openCamp,startCamp,campLoad,CAMP,PLACES,toRaid,toDay,goOut,toMorning,wallSpots,get CAMPHELD(){return CAMPHELD},MAPS,PAIR,DUOS,pairSpots,pairText,metAll,lostOnes,bossArt,bossAt,dressed,steadied,PARTS,get PINS(){return PINS},AIR,NOW,airOf,sfx,get picked(){return picked},get SOUND(){return{AC,OUT,BED}},RISKS,takeRisk,riskHand,takeStairs,ACH,ACHIEVE,NEWS,award,get SAVES(){return SAVES},saveRun,loadRun,VIEW,openMode,pickMap,get S(){return S},get mode(){return mode},get scr(){return scr},pad,aim,mouse,mouseMode,mouseSpot,chargePath,rushPath,DEFKEYS,reroll,healCost,placeMachine,step,render,hud,joy,keys,use,useInfo,throwNade,swap,resize,takePU,startRound,spawnZ,hurtP,get FLOW(){return FLOW},get WALK(){return WALK},get WINS(){return WINS},get ITEMS(){return ITEMS},get DOORS(){return DOORS},get BOXES(){return BOXES},get LINKS(){return LINKS},get MP(){return MP},floorAt,loadMap,descend,nextFloor,enterBoss,BOSS,mkZ,maybeSpit,callZ,endLog,shotPower,headshot,LOCK,lockTime,missChance,slack,ignite,takes,planJob,give,JOBS,timeToReload,rangeOf,wallSpots,get RUNS(){return RUNS},CARDS,PAIRS,card,takeCard,pickCard,grid,dealCards,explode,flow,tile,GUNS,PERK,CFG,MODES,apply,chr,bg,FXP,killZ,screen,
 play(){newGame();mode='play';screen()},get RANK(){return RANK},BIOMES,ROUTE,isWet,lineFor,nextOf:nextFloor,STORY,armorCost,rollCost,modCost,openShop,closeShop,buyMod,TWO,takes,placeBench,placeSmith,placeVault,placeKey,keySpots,hideKey,openVault,reload,handNames,takeLoot,openSmith,smithCost,sendCarts,record,crackGlass,sees,startFlood,startPush,manual(v){manual=v}};
}
