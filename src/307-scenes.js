/* ===== 5r. Scenes: people walk through the room and talk. =====
   A scene is a list of steps in SCRIPT, played in the real room with the real people. Tap for the next line, Skip for the end.
   say who, words. walk who, to a tile, and wait for them. go who, to a tile, and don't wait. face who, a direction. eye who or a tile. wait seconds. run something.
   who is a number from FOLK, 'me' for the one you play, or 'radio' for Marta on the first night. A line of somebody who isn't there is left out, so a scene never needs everybody.
   Nothing in a scene may matter to the rules: a skipped one leaves the game as if it had been watched. */
let SCENE=null,sceneOff=false;
const actor=w=>w==='me'||w===S.camp.me?S.p:S.pair&&S.pair.folk.find(q=>q.id===w)||null;
const others=()=>S.pair.folk.map(q=>q.id),plenty=(n,k)=>n+' '+k+(n===1||k==='food'||k==='scrap'||k==='ammo'||k==='fuel'?'':'s');
const SCRIPT={
 intro:()=>[['walk','me',8,13],['wait',.5],['say','me','Hello? Is anybody still here?'],['wait',.6],['face','me',-1,0],['wait',.5],['face','me',1,0],['say','me','Forty of us came on the bus this morning. A helicopter was going to pick us up from the roof.'],
  ['walk','me',4,12],['face','me',-1,0],['say','me','It never came. I went back up to look for the last few, and the bus left without me.'],['wait',.3],['say','radio','Is that a light in the hotel? If you can hear this, say something.'],['face','me',0,1],
  ['say','me','I can hear you! There is only me.'],['say','radio','I\'m Marta. I\'m in the old hospital, past the woods. It has four windows, a stove, and a door that shuts.'],['say','radio','Stay off the street. Go down through the kitchen, follow the storm pipe, and come up by the campsite.'],
  ['walk','me',8,13],['say','me','And then what?'],['say','radio','Then we stay alive until somebody comes back for us. Bring what you can carry, food most of all.'],['face','me',0,-1],['say','me','Glass. They\'re in the building.']],
 arrive:()=>{const b=S.camp.brought||{},l=GOODKEYS.filter(k=>b[k]>0).map(k=>plenty(b[k],k));return[['run',()=>{const q=actor(MARTA);if(q){q.x=X_(7*COLS+7);q.y=Y_(7*COLS+7)-20}}],['go',MARTA,9,5],['wait',1.1],['say',MARTA,'In here, quick! Mind the glass.'],['say','me','Marta? You sound taller on the radio.'],
  ['go',MARTA,6,15],['walk','me',7,13],['say',OWEN,'You made it. I owe Marta a tin of peaches.'],['eye',OWEN],['say',MARTA,'That\'s Owen. He came in on a bad leg this afternoon, so he stays where he is.'],
  ['go','me',5,15],['walk',MARTA,4,14],['face',MARTA,0,-1],['say','me',l.length?`I found ${list(l)}. It\'s not much.`:'I didn\'t find anything worth carrying. I\'m sorry.'],['say',MARTA,l.length?'It\'s more than we had. It goes on the shelf.':'You found us. We will look for food when it\'s quiet.'],
  ['wait',.4],['face',MARTA,-1,0],['say',OWEN,'Quiet. Hear that? They followed you.'],['walk',MARTA,3,15],['say',MARTA,'I have this window. You take the others. We only have to last until it gets light.']]},
 sunrise:()=>[['run',()=>{const q=actor(OWEN);if(q){q.i=1;q.x=X_(CORNER[1]*COLS+CORNER[0]);q.y=Y_(CORNER[1]*COLS+CORNER[0]);q.face=0}}],['walk',MARTA,5,14],['say',MARTA,'Listen. Nothing.'],['say','me','Is that the sun?'],['wait',.5],['eye',OWEN],['say',OWEN,'Somebody give me a hand. I\'m not spending another night on this floor.'],
  ['walk',MARTA,5,19],['wait',.4],['run',()=>{const q=actor(OWEN);if(q)q.i=0}],['wait',.4],['walk',OWEN,9,20],['say',OWEN,'It holds, as long as I don\'t dance. I can take this window tonight.'],
  ['go',MARTA,3,15],['eye','me'],['say',MARTA,'Three of us, then. But look at the boards. They will be back when it gets dark.'],['say',OWEN,'Stand by a broken window and put them back up. Then we wait.']],
 day2:()=>{const C=S.camp,n=plainN(C.food);return[['say','me','We\'re still here.'],['walk',OWEN,4,14],['face',OWEN,0,-1],['wait',.7],['say',OWEN,n?`${n===1?'One tin':n+' tins'}. One feeds two of us for a day. I counted twice.`:'Nothing. The shelf is empty. I looked behind it, too.'],['walk',MARTA,7,14],['say',MARTA,'The hotel has a kitchen, and we know the way.'],
  ...C.sign?[['say',MARTA,'There was a light there last night, on the second floor. It moved. Somebody is alive in there.'],['say','me','Then I\'m not only going for the food.']]:[['say','me','Then I know where I\'m going tonight.']],['say',OWEN,'Until then there is work here. Walk up to anything with a sign, or look at the plan on the table.']]},
 came:l=>l.flatMap(i=>[['run',()=>{const q=actor(i);if(q){q.x=X_(3*COLS+9);q.y=Y_(3*COLS+9)}}],['eye',i],['walk',i,8,9],['go',MARTA,5,14],['walk',i,8,14],['face',i,-1,0],['say',i,`${FOLK[i].n}. We met. You said there was a stove.`],['say','me','You found it. Come in, sit down.'],['say',i,FOLK[i].in],['say',i===S.camp.me?-1:others().find(k=>k!==i&&k<3)??-1,'One more at the table. And one more at the windows.']]),
 siege:k=>{const o=others()[0],out=k!=='stay',first=S.camp.raids<2;return[...out?[['run',()=>{const p=S.p;p.x=X_(4*COLS+9);p.y=Y_(4*COLS+9)}],['say','me','Shut it! Shut the door!'],['go','me',9,8],['wait',.8],['say',o,'How many?'],['say','me',{hotel:'I stopped counting in the kitchen.',cellars:'All of them. They came up out of the drains behind me.',woods:'I don\'t know. The whole tree line moved.',train:'Everything on the platform. They just followed the rails.'}[k]||'Too many.']]
  :[['wait',.5],['say','me','Did you hear that?'],['wait',.4],['say',o,'It\'s the wind.'],['wait',.7],['say',o,'No. The wind doesn\'t knock.']],
  ...first?[['say',o,'Then we do what we did the first time. Everybody takes a window.']]:[],['walk','me',7,14],['say','me','Until it gets light. That\'s all we have to do.']]},
 passed:()=>{const o=others()[0];return rnd()<.5?[['wait',.4],['say',o,'They stood outside for an hour. I could hear them breathing.'],['say','me','And then?'],['say',o,'Then they walked on. Next time they might not.']]:[['wait',.4],['say','me','There are handprints on the outside of the door.'],['say',o,'I know. Nobody slept.']]},
 gone:l=>{const n=list(l.map(i=>i?FOLK[i].n:'your friend')),o=others();return[['wait',.5],['say','me',`${n[0].toUpperCase()+n.slice(1)} ${l.length>1?'are':'is'} gone.`],['wait',.6],...o.length?[['walk',o[0],5,15],['say',o[0],'I heard. I keep looking at the door anyway.'],['say','me','We go on. That\'s what is left to do.']]:[['say','me','There is only me now. Somebody should keep the stove going.']]]}};
/* then runs when it is over, or at once when there are no scenes. Without it the game goes on where it was */
function playScene(k,then,x){
 const end=then||(()=>{mode='play';screen();acc=0;hud()});if(sceneOff)return end();
 SCENE={k,l:SCRIPT[k](x),n:-1,end,t:0,line:'',who:'',eye:{x:S.p.x,y:S.p.y+34},on:S.p,left:0};mode='scene';joyEnd();for(const q in keys)keys[q]=false;S.p.moving=false;S.sayT=0;screen('scene');sceneNext();
}
const sceneScreen=()=>'<button class="skip" data-k="skip">Skip</button><button class="talk" data-k="next" hidden></button>';
function sceneSay(){
 const b=document.querySelector('#ov .talk'),q=SCENE;if(!b)return;b.hidden=!q.line;b.innerHTML=q.line?`<b>${q.who}</b><span>${q.line}</span><i aria-hidden="true"></i>`:'';if(q.line&&pad.on)padFocus(b);
}
/* the next step. Steps that take no time run on until one does */
function sceneNext(){
 const q=SCENE;q.line='';for(;;){const e=q.l[++q.n];if(!e)return sceneEnd();const[k,w,x,y]=e,a=k==='run'||k==='wait'?null:actor(w);
  if(k==='run'){w();continue}
  if(k==='wait'){q.left=w;break}
  if(k==='say'){if(w!=='radio'&&!a)continue;q.who=w==='radio'?'Marta, on the radio':a===S.p?S.camp.me?FOLK[S.camp.me].n+' (you)':'You':a.n;q.line=x;if(a){q.on=a;const o=S.p;/* people look at whoever they talk to */if(a!==o){const u=o.x-a.x,v=o.y-a.y;if(!a.to){a.ang=Math.atan2(v,u);face(a,u,v)}if(!o.to){o.ang=Math.atan2(-v,-u);face(o,-u,-v)}}}q.t=0;sfx(w==='radio'?'radio':'step');break}
  if(!a)continue;if(k==='eye'){q.on=a;continue}if(k==='face'){a.ang=Math.atan2(y,x);face(a,x,y);continue}
  sendTo(a,x,y,a===S.p?74:64);if(k==='walk'){q.on=a;q.wait=a;break}}
 sceneSay();
}
function sceneEnd(){const q=SCENE;if(!q)return;/* everybody ends up where the scene would have taken them */for(const e of q.l.slice(Math.max(0,q.n)))if(e[0]==='run')e[1]();for(const e of q.l){const a=(e[0]==='walk'||e[0]==='go')&&actor(e[1]);if(a){a.x=X_(e[3]*COLS+e[2]);a.y=Y_(e[3]*COLS+e[2]);a.to=null}}S.p.moving=false;for(const a of S.pair?S.pair.folk:[])a.moving=false;SCENE=null;flow(true);q.end()}
function sceneTap(k){const q=SCENE;if(!q)return;if(k==='skip'){sfx('step');return sceneEnd()}/* a tap meant for the line before must not eat this one */if(q.t<.25)return;if(q.line)return sceneNext();if(q.wait){const a=q.wait;a.x=a.to?a.to.x:a.x;a.y=a.to?a.to.y:a.y;a.to=null;a.moving=false;q.wait=null;sceneNext()}else if(q.left>0){q.left=0;sceneNext()}}
function stepScene(d){
 const q=SCENE;S.t+=d;q.t+=d;S.warp=Math.max(0,S.warp-d);for(const a of[S.p,...S.pair?S.pair.folk:[]])if(a.to)stroll(a,d);
 const k=1-Math.exp(-4*d);q.eye.x+=(q.on.x-q.eye.x)*k;q.eye.y+=(q.on.y+34-q.eye.y)*k;lookFrom(S.cam,VW,VH);lookFrom(S.eye,EW,EH);
 if(q.wait&&!q.wait.to){q.wait=null;return sceneNext()}if(q.left>0&&(q.left-=d)<=0)sceneNext();
}
