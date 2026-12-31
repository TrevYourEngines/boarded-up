/* ===== 5a. Zombies in armor =====
   A few soldiers and guards wear a vest and a helmet. The armor takes the damage first, then breaks and falls off. While it holds, no shot is a headshot.
   Fire, steam and electricity go through it, as they go through the player's own.
   part: how much it takes, of the zombie's health. odds: how many of a kind wear it. from: the first round or floor with any.
   Its hat number decides, so no extra dice are rolled */
const PLATE={odds:{soldier:.25,cop:.25},from:5,part:.6,c:['#8fc4f0','#5f7f9c']};
function plateUp(z){z.plate=S.round>=PLATE.from&&z.hat*7919%1<(PLATE.odds[z.k]||0)?z.max*PLATE.part:0}
/* what is left of a hit after the armor. o.arc is fire, steam and electricity */
function throughPlate(z,d,o){
 if(!(z.plate>0)||o.arc||S.insta>0)return d;const left=Math.max(0,d-z.plate);z.plate-=d;burst(z.x,z.y,14,4,PLATE.c,60);
 if(z.plate<=0){z.plate=0;burst(z.x,z.y,18,10,PLATE.c,80);sfx('board',90);float(z.x,z.y-38,'ARMOR BROKE','#9fc4e8')}
 return left;
}
