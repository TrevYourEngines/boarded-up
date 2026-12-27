/* ===== 1c. Modes: everything that makes one way to play differ from another. =====
   The rest of the game only reads S.M, so a new mode is a new entry here.
   roundEnd(S), if a mode has it, runs when the last zombie of a round falls. */
/* classic is what Holdout was called at first. Saves and old run logs still use the key, so it stays */
/* Night shift's length: six places of five floors. After the last one the next night begins at the top again */
const NIGHT=30;
const MODES={classic:{name:'Holdout',save:'bu_best',
 start:{points:500,guns:['pistol'],gren:2,calm:3},
 hounds:r=>r%5===0,count:(r,h)=>h?4+r:5+3*r,alive:h=>h?6:28,gap:(r,h)=>h?1.1:Math.max(.35,1.9-r*.11),
 hp:r=>r<=10?100+50*(r-1):550*Math.pow(1.1,r-10),
 speed:(r,q)=>r>=6&&q<Math.min(.65,.12*(r-5))?3.2:r>=3&&q<Math.min(.95,.25*(r-2)+.1)?2.4:1.4,
 calm:8,grenades:2,dropRate:.03,maxDrops:4}};
const bestOf=(m,map)=>{try{return +localStorage.getItem(m.save+(map||MP).sfx)||0}catch(e){return 0}};
