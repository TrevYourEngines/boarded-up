/* ===== Floors on trial. Test floors in Settings opens them, and no run ever reaches one. The staff canteen is the last stand: see 304-play-stand.js ===== */
Object.assign(FURN,{
 servery({R},X,Y,w,h){R(X+3,Y+h-2,w,6,'#0007');R(X,Y-6,w,h+5,'#0d0b10');R(X+1,Y-5,w-2,h-7,'#9aa4aa');R(X+1,Y-5,w-2,2,'#c8d0d4');R(X+1,Y+h-14,w-2,12,'#5f6a72');R(X+1,Y+h-14,w-2,1,'#7f8a92');for(let i=0;i<w/28-1;i++)R(X+8+i*28,Y+h-11,20,7,'#4a545c');
  /* trays of what was for lunch */
  for(let i=0;i<4;i++){const a=X+8+i*31;R(a,Y,25,17,'#0d0b10');R(a+1,Y+1,23,15,'#6f7a82');R(a+3,Y+3,19,11,['#6a4a2a','#7a7a3a','#5a3a32','#8a6a3a'][i]);R(a+4,Y+4,9,3,['#8a6238','#96964c','#7a5044','#b08a4e'][i]);R(a+17,Y+6,9,2,'#c8d0d4')}
  R(X+w-36,Y-2,28,19,'#0d0b10');R(X+w-35,Y-1,26,17,'#d8d4c8');for(let i=0;i<3;i++)R(X+w-33+i*8,Y+2,6,6,'#f4f0e4');R(X+w-33,Y+10,14,3,'#a83a34')},
 vending({R},X,Y,w,h){R(X+2,Y+h-2,w,5,'#0007');R(X,Y-16,w,h+15,'#0d0b10');R(X+1,Y-15,w-2,h+13,'#8a2f2a');R(X+1,Y-15,w-2,2,'#c05a50');R(X+3,Y-11,12,20,'#101c24');for(let j=0;j<4;j++)for(let i=0;i<3;i++)R(X+4+i*4,Y-10+j*5,3,3,['#d8a82e','#5fb0c4','#8fbf6a','#d86a5a','#e8e2cf'][(i*3+j*2+X)%5]);R(X+17,Y-9,4,6,'#1c2026');R(X+18,Y-8,2,2,'#5dff8a');R(X+4,Y+12,12,5,'#1a0e0e')}});
const TRIAL=[
 {...HIGH,key:'s1',name:'Staff canteen',way:'elevator',lift:1,stand:1,crowd:1,types:['office','bell','cop','office','mech'],f:[['servery',12,18,7,2],['vending',11,16,1,1],['vending',19,16,1,1]],pins:[['notice','photo'],['warn'],['warn'],['warn']],walls:['#8f9a90','#74808a','#7c7a72','#74808a'],mini:['#6a7a6c','#4e5a66','#5a5850','#4e5a66'],
  floor(K,rm,X,Y){rm?slab(K,X,Y,['#4c535c','#484f58','#505761'],'#33393f'):tiles(K,X,Y,12,'#b4b0a2','#8fa39a','#6f7a72')},
  flat(K){stripes(K,14,12.75,3);const{R}=K;for(const[x,y]of[[6.8,20],[24,19]])for(let i=0;i<9;i++)R(x*TS|0,y*TS+i*8,4,8,i&1?'#26241c':'#b8942c');puddle(K,20.4,17.6,15,'#7a8a7c')}}];
