/* ===== 5d. Sprinters =====
   A few zombies run faster than you do, so you can't walk away from one: turn and shoot. Half the health of the others, and a lighter blow.
   Red eyes, a run of its own and a screech as it arrives tell it apart. Anybody can be one, so it is not an outfit.
   odds: how many, from: the first round or floor with any, most: at once. Its hat number decides, so no extra dice are rolled */
const SPRINT={odds:.06,from:4,most:2,pace:4.2,hp:.5,hit:25};
function sprintUp(z){
 if(S.round<SPRINT.from||z.plate>0||z.hat*3571%1>=SPRINT.odds||S.z.filter(q=>q.fast&&!q.dead).length>=SPRINT.most)return;
 z.fast=true;z.sp=SPRINT.pace*TS;z.hp=z.max=z.max*SPRINT.hp;z.run=SPRINT.pace;sfx('screech',400);
}
