/* ===== The tower, floors 21 to 25, going up. glass: panes you can see and shoot through until they break. lifts: elevator doors in the wall ===== */
Object.assign(FURN,{
 sofa({R},X,Y,w,h){R(X+2,Y+h-3,w-2,6,'#0006');R(X,Y-3,w,h+1,'#0d0b10');R(X+1,Y-2,w-2,9,'#3f5f7a');R(X+1,Y-2,w-2,2,'#5f86a4');R(X+4,Y+8,w-8,9,'#4f7390');R(X+1,Y+4,4,16,'#35506a');R(X+w-5,Y+4,4,16,'#35506a')},
 cooler({R},X,Y,w,h){R(X+3,Y+h-2,w,6,'#0007');R(X,Y-10,w,h+10,'#0d0b10');R(X+1,Y-9,w-2,h-6,'#8a9298');R(X+1,Y-9,w-2,2,'#b4bcc2');for(let i=0;i<w/36;i++){const a=X+8+i*34;R(a,Y-3,24,18,'#2a2f36');for(let k=0;k<4;k++)R(a+2,Y-1+k*4,20,2,'#565e68')}R(X+1,Y+h-14,w-2,13,'#5a626a');for(let i=0;i<w/6-1;i++)R(X+4+i*6,Y+h-12,3,9,'#3a4048')},
 mast({R},X,Y,w,h){R(X+2,Y+h-2,w,5,'#0006');R(X,Y+2,w,h-4,'#0d0b10');R(X+1,Y+3,w-2,h-6,'#4a5058');R(X+1,Y+3,w-2,2,'#6a7280');const a=X+w/2|0;for(let i=0;i<8;i++){R(a-8+i,Y-i*8-4,2,9,'#a83038');R(a+7-i,Y-i*8-4,2,9,'#a83038');R(a-7+i,Y-i*8-2,15-i*2,2,i&1?'#e8e4d4':'#a83038')}R(a-1,Y-72,3,12,'#c8ccd0');R(a-2,Y-75,5,4,'#ff4a3a');R(X+6,Y+6,20,11,'#1c2026');R(X+8,Y+8,9,5,'#ffb14a');R(X+20,Y+8,3,3,'#5dff8a');R(X+w-16,Y+4,3,9,'#c8ccd0');R(X+w-18,Y,7,6,'#0d0b10');R(X+w-17,Y+1,5,4,'#8a9298')}});
const CITY=(K,X,Y,x,y)=>{const{R,r}=K;let near=false;for(const w of WINS)if(Math.abs(w.x-w.nx-x)+Math.abs(w.y-w.ny-y)<=1||(Math.abs(w.x-w.nx*2-x)<=1&&Math.abs(w.y-w.ny*2-y)<=1))near=true;
 if(near){R(X,Y,TS,TS,'#3a3f48');for(let i=0;i<4;i++)R(X,Y+i*6,TS,1,'#565d69');R(X,Y,2,TS,'#c8902c');return true}
 /* the streets, a long way down */
 const v=x%4===3,h=y%4===3;R(X,Y,TS,TS,v||h?'#10141d':'#0a0d14');if(!v&&!h){R(X+1,Y+1,22,22,'#0d111a');for(let i=0;i<5;i++)if(r()<.3)R(X+3+(r()*4|0)*5,Y+3+(r()*4|0)*5,2,2,r()<.7?'#6a5a30':'#4a5a6a')}else if(r()<.12)R(X+10,Y+10,3,2,'#a85a2a');return true};
const HIGH={...BASE,tower:true,way:'stairs up',crowd:.8,dark:.5,bulb:'#dff0ff',types:['office','bell','cop','office'],pins:[['notice'],['photo','notice'],['notice','photo']],walls:['#8a94a0','#7a8a98','#8f8a84'],mini:['#5f6c7a','#54687a','#6a665f'],ground:CITY,
 floor(K,rm,X,Y){rm===1?tiles(K,X,Y,12,'#a8b0b6','#98a0a8','#76808a'):carpet(K,X,Y,'#3f4a58','#46525f','#39434f')},wall({R},rb,X,Y,W){R(X,Y+10,TS,10,shade(W,1.05));R(X+23,Y+10,1,10,shade(W,.75));R(X,Y+17,TS,2,shade(W,.7))}};
const TOWER=[
 {...HIGH,key:'x1',name:'Front lobby',front:[9,16,1],ground:(...a)=>street(...a),crowd:.4,f:[['cube',7,12,4,1],['sofa',3,5,2,1],['plant2',14,3,1,1]],glass:[[7,6,5,1]],lifts:[[12,2],[8,9]],floor(K,rm,X,Y){tiles(K,X,Y,24,'#b8b4aa','#a8a49a','#7f7c74')}},
 {...HIGH,key:'x2',name:'Open office',crowd:.6,f:[['cube',4,6,3,1],['cube',4,10,3,1],['cube',13,6,3,1],['cube',13,10,3,1],['sofa',4,18,3,1]],glass:[[9,5,1,3],[9,9,1,3]],lifts:[[13,2],[7,14]]},
 {...HIGH,key:'x3',name:'Glass offices',crowd:.38,f:[['cube',3,4,2,1],['cube',17,4,2,1],['cube',3,17,3,1],['cube',16,17,3,1],['plant2',10,18,1,1]],glass:[[3,8,3,1],[3,13,3,1],[16,8,3,1],[16,13,3,1]],lifts:[[5,2],[15,2]]},
 {...HIGH,key:'x4',name:'Server floor',crowd:.5,types:['office','mech','cop'],f:[['servers',5,5,2,4],['servers',10,5,2,4],['servers',15,5,2,4],['servers',20,5,2,4],['cube',15,18,4,1],['cooler',5,16,3,2]],glass:[[15,15,5,1]],lifts:[[13,2],[8,12],[15,12]],floor(K,rm,X,Y){slab(K,X,Y,rm===2?['#5a626c','#565e68','#5e6670']:['#3c424c','#39404a','#404650'],'#2a2f38')}},
 {...HIGH,key:'x5',name:'The roof',way:'service elevator',crowd:.4,roomy:1,pins:[],roof:1,lift:1,mic:[12.5,12.75],walls:['#5a6068'],mini:['#4a525c'],dark:.52,f:[['cooler',7,8,3,2],['cooler',15,8,3,2],['cooler',7,15,3,2],['cooler',15,15,3,2],['mast',11,11,3,1]],floor(K,rm,X,Y){slab(K,X,Y,['#4a4f57','#474c54','#4d525a'],'#3a3f47')},hang(){},
sky:[0],flat(K){const{R}=K,a=4*TS+9,b=4*TS+9,w=17*TS-18,h=16*TS-18;
   /* a painted line all the way round */
   for(let i=0;i<w;i+=12){R(a+i,b,8,2,'#b8902c');R(a+i,b+h,8,2,'#b8902c')}for(let i=0;i<h;i+=12){R(a,b+i,2,8,'#b8902c');R(a+w,b+i,2,8,'#b8902c')}
   puddle(K,12.4,17.6,24,'#2c3a48');puddle(K,18.6,6.4,16,'#2c3a48')}}];
