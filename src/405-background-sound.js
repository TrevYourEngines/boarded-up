/* ===== 10d. Background sound. One quiet bed of filtered noise for each place, and small sounds now and then. =====
   Everything is made here, like the effects, so there are no files to load. It must stay under the fight:
   you still have to hear boards break and the groan behind you. tests/ambience.js measures that. */
/* f, q: where the noise is cut and how sharply. v: how loud. sway: how far and how slowly it moves. hum: a low note under it.
   now: the small sounds, picked at random every gap to gap*2.5 seconds */
const AIR={
 hotel:{type:'lowpass',f:210,q:.6,v:.1,sway:[.15,.11],hum:[50,.006],gap:5,now:['creak','knock','creak']},
 water:{type:'lowpass',f:330,q:1.2,v:.09,sway:[.3,.23],hum:[41,.012],gap:1.6,now:['drip','drip','drip','drip','gurgle']},
 woods:{type:'bandpass',f:430,q:.8,v:.11,sway:[.45,.13],hum:null,gap:5,now:['owl','twig','rustle','rustle']},
 train:{type:'lowpass',f:260,q:.8,v:.1,sway:[.25,.17],hum:[60,.007],gap:4,now:['metal','tick2','creak','metal']},
 labs:{type:'lowpass',f:240,q:1.1,v:.09,sway:[.2,.13],hum:[100,.008],gap:3,now:['buzz','bubble2','bubble2','metal','drip']},
 tower:{type:'bandpass',f:760,q:3.2,v:.13,sway:[.4,.19],hum:[120,.005],gap:6,now:['metal','buzz','gust']}};
const airOf=()=>MP.lab?'labs':MP.wet||MP.drains?'water':MP.woods?'woods':MP.rail||MP.yard||MP.track?'train':MP.tower||MP.lifts||MP.roof?'tower':'hotel';
let BED=null,airT=0,airAt=0;
/* a soft note into the bed's own volume, so pausing and the setting quiet these too */
function hush(f,f2,d,v,type='sine',dl=0){const o=AC.createOscillator(),a=AC.createGain(),t=AC.currentTime+dl;a.gain.value=0;o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+d);a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(v,t+Math.min(.03,d*.2));a.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(a).connect(BED.out);o.start(t);o.stop(t+d+.02)}
function puff(f,q,d,v,type='bandpass',dl=0){const s=AC.createBufferSource(),b=AC.createBiquadFilter(),a=AC.createGain(),t=AC.currentTime+dl;a.gain.value=0;s.buffer=nbuf;b.type=type;b.frequency.value=f;b.Q.value=q;a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(v,t+d*.3);a.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(b).connect(a).connect(BED.out);s.start(t,Math.random()*.4,d+.02)}
const NOW={
 creak:()=>{const f=130+ri(70);hush(f,f*1.5,.5,.018,'sawtooth');hush(f*1.4,f*1.1,.35,.012,'sawtooth',.5)},
 knock:()=>{const n=2+ri(2);for(let i=0;i<n;i++)hush(190,120,.12,.045,'sine',i*.22)},
 drip:()=>{const f=900+ri(900);hush(f,f*1.5,.07,.05);hush(f*1.02,f*1.5,.07,.018,'sine',.17);hush(f*1.02,f*1.5,.07,.007,'sine',.34)},
 gurgle:()=>{for(let i=0;i<5;i++)hush(140+ri(120),260+ri(140),.09,.035,'sine',i*.1+Math.random()*.04)},
 bubble2:()=>{for(let i=0;i<7;i++)hush(240+ri(200),420+ri(200),.07,.022,'sine',i*.13+Math.random()*.05)},
 owl:()=>{hush(390,370,.28,.03);hush(400,360,.55,.03,'sine',.42)},
 twig:()=>{puff(2400,1,.05,.06);puff(1700,1,.06,.05,'bandpass',.07)},
 rustle:()=>{for(let i=0;i<3;i++)puff(3200,.7,.22,.02,'bandpass',i*.16)},
 metal:()=>{const f=210+ri(120);for(const m of[1,2.76,5.4])hush(f*m,f*m*.985,1.5/m**.5,.016/m)},
 tick2:()=>{hush(1500,1200,.04,.02,'square');hush(1300,1100,.04,.016,'square',.3)},
 buzz:()=>{for(let i=0;i<3;i++)hush(120,120,.07,.02,'sawtooth',i*.11)},
 gust:()=>puff(620,4,2.2,.1)};
function makeBed(){
 const n=AC.sampleRate*5,buf=AC.createBuffer(1,n,AC.sampleRate),d=buf.getChannelData(0),k=AC.sampleRate*.5|0;for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
 /* the end fades into the start, so the loop has no click */
 for(let i=0;i<k;i++){const q=i/k;d[n-k+i]=d[n-k+i]*Math.sqrt(1-q)+d[i]*Math.sqrt(q)}
 const src=AC.createBufferSource(),fil=AC.createBiquadFilter(),air=AC.createGain(),hum=AC.createOscillator(),low=AC.createGain(),out=AC.createGain();src.buffer=buf;src.loop=true;src.loopStart=k/AC.sampleRate;
 air.gain.value=low.gain.value=out.gain.value=0;hum.type='triangle';src.connect(fil).connect(air).connect(out);hum.connect(low).connect(out);out.connect(OUT);src.start();hum.start();return{fil,air,hum,low,out,at:''}}
/* four times a second is plenty for something this slow */
function airTick(now){
 if(now-airAt<250)return;const dt=Math.min(1,(now-airAt)/1000);airAt=now;if(!AC||AC.state!=='running')return;
 const on=CFG.air&&!mute&&!document.hidden&&(mode==='play'||mode==='camp'||mode==='scene'||picking());if(!BED){if(!on)return;try{BED=makeBed()}catch(e){CFG.air=false;return}}
 const t=AC.currentTime,k=airOf(),A=AIR[k],B=BED;if(B.at!==k){B.at=k;B.fil.type=A.type;B.fil.Q.value=A.q;B.hum.frequency.value=A.hum?A.hum[0]:40;airT=2}
 B.out.gain.setTargetAtTime(on?mode==='play'?1:.5:0,t,on?.6:.08);
 const w=1+A.sway[0]*Math.sin(t*A.sway[1]*TAU)+A.sway[0]*.4*Math.sin(t*A.sway[1]*TAU*2.7);B.fil.frequency.setTargetAtTime(A.f*w,t,.4);B.air.gain.setTargetAtTime(A.v*(.7+.3*w),t,.4);
 /* the hum is the power: it goes when the lamps do */
 B.low.gain.setTargetAtTime(A.hum&&S.power?A.hum[1]:0,t,.2);
 if(on&&mode==='play'&&(airT-=dt)<=0){airT=A.gap*(1+Math.random()*1.5);try{NOW[A.now[ri(A.now.length)]]()}catch(e){}}
}
/* the game's clock stops with the screen, so leaving has to quiet it here */
document.addEventListener('visibilitychange',()=>{if(document.hidden&&BED)BED.out.gain.setTargetAtTime(0,AC.currentTime,.03)});
