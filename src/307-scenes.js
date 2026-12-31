/* ===== 5r. Scenes: people walk through the room and talk. =====
   A scene is a list of steps in SCRIPT, played in the real room with the real people. Tap for the next line, Skip for the end.
   say who, words. walk who, to a tile, and wait for them. go who, to a tile, and don't wait. face who, a direction. eye who or a tile. wait seconds. run something.
   who is a number from FOLK, 'me' for the one you play, 'voice' for the radio before you know who it is, 'radio' for Marta on the first night, or 'pilot'. sky 1 to 3 shows the street outside instead of the room, see 308-ending.js. A line of somebody who isn't there is left out, so a scene never needs everybody.
   Nothing in a scene may matter to the rules: a skipped one leaves the game as if it had been watched. */
let SCENE=null,sceneOff=false;
const actor=w=>w==='me'||w===S.camp.me?S.p:S.pair&&S.pair.folk.find(q=>q.id===w)||null;
const ONAIR={voice:'On the radio',radio:'Marta, on the radio',pilot:'Pilot, on the radio'};
const others=()=>S.pair.folk.map(q=>q.id),plenty=(n,k)=>n+' '+k+(n===1||k==='food'||k==='scrap'||k==='ammo'||k==='fuel'?'':'s');
/* numbers as people say them */
const NUM='No One Two Three Four Five Six Seven Eight Nine Ten Eleven Twelve'.split(' '),numUp=n=>NUM[n]||''+n,numLow=n=>numUp(n).toLowerCase();
/* How people talk: tired and blunt. Short lines that say what they mean. No jokes to fill a silence, no speeches, no swearing, and nobody explains what the player can see.
   The red scarf runs through it: a man Marta knew knocked in the first week, and she didn't open. From then on it is about doors: she opens for you, 'scarf' tells it, and she leaves the door open at the end */
const SCRIPT={
 intro:()=>[['walk','me',8,13],['wait',.5],['say','me','Hello?'],['wait',.6],['face','me',-1,0],['wait',.5],['face','me',1,0],['wait',.4],['say','me','The bus is gone. They didn\'t wait.'],
  ['walk','me',4,12],['face','me',-1,0],['wait',.3],['say','voice','You in the hotel. Put that light out. They can see it too.'],['face','me',0,1],
  ['say','me','Who is this?'],['say','radio','Marta. Old hospital, past the woods. Are you hurt?'],['say','me','No.'],['say','radio','Then come. Kitchen, storm pipe, campsite. Not the street.'],['say','radio','Bring food. Knock when you get here. I\'ll open.'],
  ['walk','me',8,13],['wait',.4],['face','me',0,-1],['say','me','They\'re inside.']],
 arrive:()=>{const b=S.camp.brought||{},l=GOODKEYS.filter(k=>b[k]>0).map(k=>plenty(b[k],k));return[['run',()=>{const q=actor(MARTA);if(q){q.x=X_(7*COLS+7);q.y=Y_(7*COLS+7)-20}}],['go',MARTA,9,5],['wait',1.1],['say',MARTA,'Inside. Quick.'],['say',MARTA,'Anybody behind you?'],['say','me','I didn\'t look.'],
  ['go',MARTA,6,15],['walk','me',7,13],['say',OWEN,'Is that the one from the hotel?'],['eye',OWEN],['say',MARTA,'That\'s Owen. Bad leg. He got here this afternoon.'],
  ['go','me',5,15],['walk',MARTA,4,14],['face',MARTA,0,-1],['say','me',l.length?`I found ${list(l)}.`:'I didn\'t find anything.'],['say',MARTA,l.length?'Put it on the shelf. It\'s for everybody.':'Then we go out again tomorrow.'],
  ['wait',.4],['face',MARTA,-1,0],['say',OWEN,'Quiet. They followed you.'],['walk',MARTA,3,15],['say',MARTA,'I have this window. Take the others. We hold until it gets light.']]},
 sunrise:()=>[['run',()=>{const q=actor(OWEN);if(q){q.i=1;q.x=X_(CORNER[1]*COLS+CORNER[0]);q.y=Y_(CORNER[1]*COLS+CORNER[0]);q.face=0}}],['walk',MARTA,5,14],['say',MARTA,'They\'ve gone.'],['say','me','Is it like this every night?'],['say',MARTA,'No. Some nights are quiet.'],['wait',.5],['eye',OWEN],['say',OWEN,'Help me up.'],
  ['walk',MARTA,5,19],['wait',.4],['run',()=>{const q=actor(OWEN);if(q)q.i=0}],['wait',.4],['walk',OWEN,9,20],['say',OWEN,'It holds. I can take this window tonight.'],
  ['go',MARTA,3,15],['eye','me'],['say',MARTA,'They\'ll be back when it\'s dark. Stand at the broken windows and board them up.']],
 day2:()=>{const C=S.camp,n=plainN(C.food),d=foodDays(n);return[['walk',OWEN,4,14],['face',OWEN,0,-1],['wait',.7],['say',OWEN,n?`${numUp(n)} tin${n===1?'':'s'}. ${d?`${numUp(d)} day${d===1?'':'s'}.`:'Not enough for tomorrow.'}`:'There\'s no food.'],...d?[['say','me','And then?'],['say',OWEN,'Then nothing.']]:[],['walk',MARTA,7,14],['say',MARTA,n?'We split what there is. Same for everybody.':'Then nobody eats tomorrow.'],['say','me','I\'ll try the hotel tonight.'],
  ...C.sign?[['say',MARTA,'There was a light there last night. Second floor. Somebody\'s alive.'],['say','me','Then I\'ll look for them.']]:[],['say',OWEN,'There\'s work here until dark. Check anything with a sign on it, or the plan on the table.']]},
 came:l=>l.flatMap(i=>[['run',()=>{const q=actor(i);if(q){q.x=X_(3*COLS+9);q.y=Y_(3*COLS+9)}}],['eye',i],['walk',i,8,10],['go',MARTA,5,14],['walk',i,8,14],['face',i,-1,0],['say',i,`${FOLK[i].n}. You said I could come.`],['say','me','Sit down. Eat something.'],['say',i,FOLK[i].in],['say',i===S.camp.me?-1:others().find(k=>k!==i&&k<3)??-1,'One more to feed. One more at the windows.']]),
 siege:k=>{const o=others()[0],out=k!=='stay',first=S.camp.raids<2;return[...out?[['run',()=>{const p=S.p;p.x=X_(4*COLS+9);p.y=Y_(4*COLS+9)}],['say','me','Shut the door!'],['go','me',9,8],['wait',.8],['say',o,'How many?'],['say','me',{hotel:'I stopped counting.',cellars:'A lot. They came up out of the drains.',woods:'I couldn\'t see the end of them.',train:'The whole platform.'}[k]||'Too many.']]
  :[['wait',.5],['say','me','Somebody\'s knocking.'],['wait',.7],['say',o,'That\'s not one person.']],
  ...first?[['say',o,'Everybody take a window. Same as the first night.']]:[],['walk','me',7,14],['say','me','Until it gets light.']]},
 passed:()=>{const o=others()[0];return rnd()<.5?[['wait',.4],['say',o,'They stood outside for an hour.'],['say','me','Did they try the door?'],['say',o,'Not this time.']]:[['wait',.4],['say','me','There are handprints on the door.'],['say',o,'I know. I heard them.']]},
 /* l.home: they died in an attack on the house, where everybody saw it */
 gone:l=>{const n=list(l.map(i=>i?FOLK[i].n:'your friend')),N=n[0].toUpperCase()+n.slice(1),o=talker(MARTA)??others()[0],us=l.length>1;return[['wait',.5],...l.home?[['say','me',`${N} ${us?'are':'is'} dead.`],['wait',.6],...o!==undefined?[['walk',o,5,15],['say',o,'I know. I was there.'],['say','me',us?'We have to cover those windows.':'Somebody has to take that window.']]:[['say','me','That leaves me.']]]
  :[['say','me',`${N} ${us?'aren\'t':'isn\'t'} back.`],['wait',.6],...o!==undefined?[['walk',o,5,15],['say',o,'Did anybody knock?'],['say','me','No.'],['say',o,'You\'re sure.'],['say','me','I sat by the door all night.']]:[['say','me','It\'s been light for an hour. Nobody\'s coming.']]]]},
 scarf:()=>[['wait',.4],['go','me',8,10],['walk',MARTA,9,6],['face',MARTA,0,-1],['wait',.6],['say','me','What is it?'],['say',MARTA,'A man came to this door, the first week. Red scarf. He worked here. I knew him.'],['say','me','What happened?'],['say',MARTA,'I was alone. I didn\'t open it.'],['wait',1],['say','me','You opened it for me.'],['wait',.5],['say',MARTA,'Yes.']],
 mast:()=>{const o=others()[0];return[['wait',.4],['say','me','The light on the tower is still on.'],['say',o,'It has power. Nothing else does.'],['say','me','Then there could be a radio up there.'],['say',o,'The street was full of them. It\'s clear today.'],['say','me','It\'ll need fuel.']]},
 call:()=>{const n=aliveFolk().length;return[['walk','me',18,7],['face','me',0,-1],['say','me','It\'s not broken. It\'s out of fuel.'],['wait',.6],['run',()=>sfx('hum')],['say','me','Hello? Can anybody hear me?'],['wait',1.2],['say','me','Anybody.'],['say','pilot','Who is this? Are you on the tower?'],['say','me',n<2?'Yes. I\'m at the old hospital, past the woods. It\'s just me.':`Yes. We\'re at the old hospital, past the woods. There are ${numLow(n)} of us.`],['say','me','A helicopter was meant to come to the hotel.'],['say','pilot','That was ours. It didn\'t come back.'],['say','pilot',`I can get to you in ${numLow(ENDING.wait)} days. I have to find fuel first.`],['wait',.5],['say','pilot','There\'s a crowd on the road. A big one. It\'s going your way.'],['say','me','When does it get here?'],['say','pilot','Before I do. Every night there\'ll be more of them.'],['say','pilot','Keep a radio on.']]},
 half:()=>{const o=others()[0]??'me';return[['wait',.4],['say','pilot','Hospital, are you there?'],['say','me','We\'re here.'],['say','pilot',`I have the fuel. ${numUp(ENDING.half)} nights. I land at sunrise.`],['say',o,'What about the crowd?'],['say','pilot','The road\'s full. It gets worse from here.'],['say','me','We\'ll be here.']]},
 lastday:()=>{const o=others()[0];return[['wait',.4],['say','pilot','Hospital. I fly tonight. I land at sunrise.'],['say','me','We\'ll be ready.'],['say','pilot','They\'ll all get there before me. Nobody goes out tonight.'],['wait',.5],['say',o,'One more night.'],['say','me','Use everything. There\'s nothing to save it for.']]},
 final:()=>{const o=others()[0];return[['walk','me',7,14],['wait',.6],['say',o,'I can\'t see the street. Just them.'],['say','me','How long until it\'s light?'],['say',o,'Hours.'],['say',talker(MARTA)??o??'me','Everybody take a window. The door stays shut.']]},
 rescue:()=>{const o=others()[0],n=aliveFolk().length,q=others().find(i=>i!==MARTA);return[['wait',.7],['say',o,'They\'ve stopped.'],['wait',.6],['run',()=>sfx('rotor')],['wait',.5],['say','me','Listen.'],['walk','me',9,5],
  ['sky',1],['wait',2.6],['say','pilot','Hospital, I see you. How many?'],['say','me',n<2?'One. Just me.':numUp(n)+'.'],['wait',1.6],['say','pilot','I have room. Heads down.'],['sky',2],['wait',4.4],['say',MARTA,'I left the door open. Somebody might need it.'],['sky',3],['wait',3.5],['say',q??'me','I can\'t hear them any more.'],...q!==undefined?[['say','me','No. They\'re gone.']]:[],['wait',1.5]]}};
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
  if(k==='say'){if(!ONAIR[w]&&!a)continue;q.who=ONAIR[w]||(a===S.p?S.camp.me?FOLK[S.camp.me].n+' (you)':'You':a.n);q.line=x;if(a){q.on=a;const o=S.p;/* people look at whoever they talk to */if(a!==o){const u=o.x-a.x,v=o.y-a.y;if(!a.to){a.ang=Math.atan2(v,u);face(a,u,v)}if(!o.to){o.ang=Math.atan2(-v,-u);face(o,-u,-v)}}}q.t=0;sfx(ONAIR[w]?'radio':'step');break}
  if(k==='sky'){S.fly={n:w,t:0,t0:S.fly?S.fly.t0+S.fly.t:0};continue}
  if(!a)continue;if(k==='eye'){q.on=a;continue}if(k==='face'){a.ang=Math.atan2(y,x);face(a,x,y);continue}
  sendTo(a,x,y,a===S.p?74:64);if(k==='walk'){q.on=a;q.wait=a;break}}
 sceneSay();
}
function sceneEnd(){const q=SCENE;if(!q)return;/* everybody ends up where the scene would have taken them */for(const e of q.l.slice(Math.max(0,q.n)))if(e[0]==='run')e[1]();for(const e of q.l){const a=(e[0]==='walk'||e[0]==='go')&&actor(e[1]);if(a){a.x=X_(e[3]*COLS+e[2]);a.y=Y_(e[3]*COLS+e[2]);a.to=null}}S.p.moving=false;for(const a of S.pair?S.pair.folk:[])a.moving=false;SCENE=null;flow(true);q.end()}
function sceneTap(k){const q=SCENE;if(!q)return;if(k==='skip'){sfx('step');return sceneEnd()}/* a tap meant for the line before must not eat this one */if(q.t<.25)return;if(q.line)return sceneNext();if(q.wait){const a=q.wait;a.x=a.to?a.to.x:a.x;a.y=a.to?a.to.y:a.y;a.to=null;a.moving=false;q.wait=null;sceneNext()}else if(q.left>0){q.left=0;sceneNext()}}
function stepScene(d){
 const q=SCENE;S.t+=d;q.t+=d;if(S.fly){S.fly.t+=d;sfx('rotor',210)}S.warp=Math.max(0,S.warp-d);for(const a of[S.p,...S.pair?S.pair.folk:[]])if(a.to)stroll(a,d);
 const k=1-Math.exp(-4*d);q.eye.x+=(q.on.x-q.eye.x)*k;q.eye.y+=(q.on.y+34-q.eye.y)*k;lookFrom(S.cam,VW,VH);lookFrom(S.eye,EW,EH);
 if(q.wait&&!q.wait.to){q.wait=null;return sceneNext()}if(q.left>0&&(q.left-=d)<=0)sceneNext();
}
