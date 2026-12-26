/* ===== 1e. Attachments you can see. Each gun has its own place for every part. =====
   Dark metal with one small spot of color each, so a gun with everything on it still reads as one gun.
   Same grid as GA: x from 0 to 25 and the hand near 6,7, but parts may reach up to y -4 and down to y 17. */
/* a scope with a blue lens, for the long guns only: both rifles, the assault rifle and the machine gun. It stands on a top edge at y */
const scopeOn=(x,y,w=7,h=3)=>R=>{R(x+1,y-1,1,1,'#33363f');R(x+w-2,y-1,1,1,'#33363f');R(x,y-1-h,w,h,'#33363f');R(x,y-1-h,w,1,'#5d6370');R(x+w-1,y-1-h,1,h,'#8fc7ff')};
/* a slim red dot shaped like a backward L: a low base, and a lens standing at its front */
const dotOn=(x,y)=>R=>{R(x,y-1,5,1,'#33363f');R(x,y-1,2,1,'#5d6370');R(x+4,y-3,1,2,'#5d6370');R(x+3,y-3,1,2,'#ff4a3a')};
/* a steady grip where a front grip won't fit: the handle or stock turns plain olive drab. Each block is x, y, width, height, and the first gets a lit top edge */
const drabOn=(...l)=>R=>{for(const[x,y,w,h]of l)R(x,y,w,h,'#4f6a35');const[x,y,w]=l[0];R(x,y,w,1,'#78955a')};
/* a slim front grip, two wide */
const gripOn=(x,y,h=4)=>R=>{R(x,y,2,h,'#1b1d23');R(x,y,1,h,'#5d6370')};
/* a longer magazine with a brass end */
const magOn=(x,y,w,h=3)=>R=>{R(x,y,w,h,'#5d6370');R(x,y,1,h,'#8b93a3');R(x,y+h-1,w,1,'#d59a22')};
/* a longer tube under a barrel */
const tubeOn=(x,y,w)=>R=>{R(x,y,w,2,'#5d6370');R(x,y,w,1,'#8b93a3');R(x+w-1,y,1,2,'#d59a22')};
/* Headhunter: a laser under the barrel, and one red band for each time it is fitted. h is the barrel's height, thin a slimmer laser */
const laserOn=(x,y,h,thin)=>(R,n)=>{for(let i=0;i<n;i++)R(x-2*i,y,1,h,'#b0382a');R(x-2,y+h,4,thin?1:2,'#33363f');R(x+1,y+h,1,thin?1:2,'#ff6a55')};
const PARTS={
 pistol:{sight:dotOn(5,3),ext:magOn(4,11,3),grip:drabOn([5,6,3,2],[4,8,3,3]),crit:(R,n)=>{for(let i=0;i<n;i++)R(14-2*i,3,1,2,'#b0382a');R(12,6,4,2,'#77704f');R(12,6,4,1,'#9a9270');R(15,6,1,2,'#ff6a55')}},
 magnum:{sight:dotOn(8,4),grip:drabOn([1,8,3,2],[0,10,3,3]),crit:laserOn(19,4,3)},
 bolt:{sight:scopeOn(6,4,12),ext:magOn(10,8,4),grip:drabOn([4,6,3,3]),crit:laserOn(24,5,1,1)},
 semi:{sight:scopeOn(8,4),ext:magOn(10,8,3),grip:drabOn([4,6,4,3]),crit:laserOn(22,5,1)},
 pump:{sight:dotOn(7,4),ext:tubeOn(21,6,5),grip:gripOn(18,9,3),crit:laserOn(23,4,2)},
 smg:{sight:dotOn(7,4),ext:magOn(11,11,2),grip:gripOn(14,6,3),crit:laserOn(17,5,1,1)},
 ar:{sight:scopeOn(6,3),ext:magOn(12,13,3),grip:gripOn(17,7),crit:laserOn(22,5,1)},
 auto:{sight:dotOn(7,3),ext:magOn(11,13,6),grip:gripOn(20,7),crit:laserOn(23,4,3)},
 lmg:{sight:scopeOn(5,3),ext:magOn(9,13,6),grip:gripOn(19,7),crit:laserOn(23,4,2)},
 arc:{sight:dotOn(4,4),ext:magOn(9,9,4),crit:laserOn(11,4,5)},
 nail:{sight:dotOn(6,3),ext:R=>{for(let i=0;i<6;i++)R(16-i,8+i,2,1,'#5d6370');R(10,13,3,1,'#d59a22')},grip:drabOn([6,7,3,5]),crit:laserOn(18,4,2,1)}};
/* a gun with everything that is on it, as a picture 30 by 24 with the grid's corner at 1,5 */
const dressed=(k,m)=>sprite(30,24,R=>{const at=(x,y,w,h,c)=>R(x+1,y+5,w,h,c);GA[k](at);if(m)for(const q of['ext','grip','crit','sight'])if(m[q]&&PARTS[k][q])PARTS[k][q](at,m[q])});
