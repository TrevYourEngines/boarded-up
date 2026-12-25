/* ===== 10a. Twin sticks: one thumb moves, the other aims and fires. Off unless chosen in Settings ===== */
const aim={on:false,id:null,bx:0,by:0,dx:0,dy:0},arrows={};
/* what the aiming stick points at. undefined: the setting is off, so guns aim themselves. null: nobody is aiming, so don't fire.
   A zombie within about 9 degrees of the stick counts as aimed at, because a thumb on glass is not that exact */
function aimAt(range){
 if(!CFG.twin)return;const p=S.p;let x=aim.on?aim.dx:pad.rx,y=aim.on?aim.dy:pad.ry;if(arrows.a)x--;if(arrows.d)x++;if(arrows.w)y--;if(arrows.s)y++;
 if(hyp(x,y)<.35)return null;const a=Math.atan2(y,x);let b=null,bd=.16;
 for(const z of S.z){if(z.dead||!targetable(z)||hyp(z.x-p.x,z.y-p.y)>range||!sees(p.x,p.y,z.x,z.y))continue;const q=Math.abs(Math.atan2(Math.sin(Math.atan2(z.y-p.y,z.x-p.x)-a),Math.cos(Math.atan2(z.y-p.y,z.x-p.x)-a)));if(q<bd){bd=q;b=z}}
 return b||{x:p.x+Math.cos(a)*90,y:p.y+Math.sin(a)*90};
}
function drawSticks(){
 const one=(q,side,c)=>{const l=side==='l',x=q.on?q.bx:l?84:CW-84,y=q.on?q.by:CH_-84;ctx.globalAlpha=q.on?.35:.16;ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,48,0,TAU);ctx.fill();ctx.globalAlpha=q.on?.75:.3;ctx.beginPath();ctx.arc(x+q.dx*40,y+q.dy*40,21,0,TAU);ctx.fill()};
 one(joy,CFG.left?'r':'l','#fff');one(aim,CFG.left?'l':'r','#ff8a6a');ctx.globalAlpha=1;
}
