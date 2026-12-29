/* ===== 6a. The mouse on a computer: the gun points at the cursor, and a click fires. The first click with a mouse turns it on, and a finger or a
   controller turns it off. While it is on, nothing aims by itself, so like twin sticks it has no wait and no wide shots (byHand).
   x and y are on the screen. b is what is held, down is a left button pressed on the room, and click is a press that still owes a shot */
const mouse={on:false,x:0,y:0,b:0,down:false,click:null,told:false,seen:false,touch:false,typed:false},CLICK=.3;
/* a phone has no use for the setting */
const hasMouse=()=>mouse.seen||mouse.typed||matchMedia('(any-pointer:fine)').matches;
function mouseMode(on){
 on=on&&CFG.mouse;if(!on){mouse.down=false;mouse.click=null}mouse.on=on;const c=document.body.classList;c.toggle('mouse',on);
 /* the buttons only move up to make room for thumbs */
 c.toggle('twin',CFG.twin&&!on);if(on)capKeys();
}
/* twin sticks can also aim with the arrow keys, and those win while one is held */
const byMouse=()=>mouse.on&&!(arrows.w||arrows.a||arrows.s||arrows.d),byHand=()=>CFG.twin||mouse.on;
/* A second button pressed while the first is held only shows up as a move, so all three events read which buttons are down */
function mouseRead(e){
 if(e.pointerType!=='mouse'){if(e.type==='pointerdown'){mouse.touch=true;mouseMode(false)}return}
 if(e.type==='pointerdown'){mouse.seen=true;mouse.touch=false}const hit=e.buttons&~mouse.b;mouse.b=e.buttons;const r=cv.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top;
 if(e.type==='pointerdown'&&!mouse.on)mouseMode(true);if(!(e.buttons&1))mouse.down=false;
 if(!mouse.on||mode!=='play'||!hit||e.target.closest&&e.target.closest('button,#ov'))return;
 if(hit&1){mouse.down=true;mouse.click={s:S,at:S.t,x:mouse.x,y:mouse.y}}if(hit&2)throwNade();
}
for(const n of['pointerdown','pointermove','pointerup'])addEventListener(n,mouseRead,true);
addEventListener('pointercancel',()=>mouse.down=false);addEventListener('blur',()=>{mouse.down=false;mouse.click=null;mouse.b=0});
addEventListener('keydown',()=>{mouse.touch=false;mouse.typed=true},true);
/* An empty gun always reloads. This is about topping up a magazine that isn't empty, which can be off only for someone at a keyboard:
   a finger and a controller have no button for it */
const selfReload=()=>CFG.reload||mouse.touch||pad.on;
/* a quick click still fires if the gun was between two shots, at the spot that was clicked */
const clicked=()=>{const c=mouse.click;return c&&c.s===S&&S.t-c.at<CLICK&&!(S.shotT>c.at)?c:null};
/* what is under the cursor: a zombie, drawn from its feet up, or else a spot on the floor. A gun is held 12 above the feet */
function mouseSpot(){
 const c=!mouse.down&&clicked()||mouse,x=S.cam.x+c.x/Z,y=S.cam.y+c.y/Z;let b=null,bd=1e9;
 for(const z of S.z){if(z.dead||!targetable(z))continue;const big=z.k==='boss',dog=z.k==='hound',w=big?22:13,h=big?58:dog?24:38;if(Math.abs(z.x-x)>w||y>z.y+6||y<z.y-h)continue;const d=hyp(z.x-x,z.y-h/2-y);if(d<bd){bd=d;b=z}}
 return b||{x,y:y+12};
}
/* turns the gun to the cursor, and gives back what to shoot at, or null while no button is held */
function mouseAim(){
 const p=S.p,T=mouseSpot(),d=hyp(T.x-p.x,T.y-p.y);if(!mouse.told){mouse.told=true;padSay('Click to shoot, right click for grenades')}
 if(d>4)p.ang=Math.atan2(T.y-p.y,T.x-p.x);
 return mouse.down||clicked()?d>4?T:{x:p.x+Math.cos(p.ang)*90,y:p.y+Math.sin(p.ang)*90}:null;
}
