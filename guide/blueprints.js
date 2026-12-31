// a blueprint of every Night shift floor, drawn from its tiles. Returns {floor:{name,size,svg}}
module.exports=async p=>{
const L=await p.evaluate(()=>{const G=__game;G.manual(true);const o=[];for(let i=1;i<=30;i++){G.play();G.S.round=i-1;if(i>1)G.descend();const m=G.MP;o.push({name:m.name,rows:m.rows,rooms:m.rooms,front:m.front,glass:m.glass,lifts:m.lifts,creek:m.creek,tubes:m.tubes,lift:m.lift})}return o});
const PLANS={};L.forEach((m,n)=>{const R=m.rows,at=(x,y)=>(R[y]||'')[x]||',',W=R[0].length;let x0=99,x1=0,y0=99,y1=0,floor=0,win=[];const S={fl:'',dr:'',lo:'',hi:'',wl:'',ex:''},st=[];
 const open=c=>c!==','&&c!=='#'&&c!=='W';
 R.forEach((r,y)=>{for(let x=0;x<W;x++){const c=r[x];if(c===',')continue;x0=Math.min(x0,x);x1=Math.max(x1,x+1);y0=Math.min(y0,y);y1=Math.max(y1,y+1);const q=`M${x} ${y}h1v1h-1z`;
  if(c==='#'||c==='W'){S.wl+=q;if(c==='W')win.push([x,y])}else if(c==='a')S.ex+=q;else if(c===':'||c==='b')S.dr+=q;else{S.fl+=q;if(c==='o')S.lo+=q;else if(c==='O')S.hi+=q;else floor++}
  if(c==='P')st.push(x+.5,y+.5)}});
 let g='';if(m.creek)for(const[x,w,a,z]of m.creek){const t=Math.max(a,y0),e=Math.min(z,y1);g+=`<path class="ck" d="M${x} ${t}h${w}v${e-t}h${-w}z"/>`}
 /* joins neighbouring tiles, so the file stays small */
 const P=(c,d)=>{if(!d)return'';const t=new Set([...d.matchAll(/M(\d+) (\d+)/g)].map(q=>q[2]*100+ +q[1]));let o='';for(const k of t){if(!t.has(k))continue;let w=1,h=1;while(t.has(k+w)&&(k+w)%100)w++;const row=j=>{for(let i=0;i<w;i++)if(!t.has(k+j*100+i))return false;return true};while(row(h))h++;for(let j=0;j<h;j++)for(let i=0;i<w;i++)t.delete(k+j*100+i);o+=`M${k%100} ${k/100|0}h${w}v${h}h${-w}z`}return`<path class="${c}" d="${o}"/>`};
 let s=P('fl',S.fl)+g+P('dr',S.dr)+P('lo',S.lo)+P('bk',S.hi)+P('wa',S.wl)+P('ex',S.ex);
 for(const[x,y]of win){const v=open(at(x-1,y))||open(at(x+1,y)),F=m.front&&m.front[0]===x&&m.front[1]===y;s+=F?`<path class="fd" d="M${x-1} ${y+.5}h3"/>`:`<path class="wn" d="${v?`M${x+.5} ${y}v1`:`M${x} ${y+.5}h1`}"/>`}
 for(const[x,y,w,h]of m.glass||[])s+=`<path class="gl" d="M${x} ${y}h${w}v${h}h${-w}z"/>`;
 for(const[x,y]of m.lifts||[])s+=`<path class="lf" d="M${x} ${y}h2v1h-2z"/>`;
 for(const[x,y,w,h]of m.tubes||[])s+=`<path class="tb" d="M${x} ${y}h${w}v${h}h${-w}z"/>`;
 const e=/M(\d+) (\d+)/.exec(S.ex);if(e)s+=`<text x="${+e[1]+1.5}" y="${+e[2]-.35}">${m.lift?'Elevator':'Stairs'}</text>`;
 s+=`<circle class="me" cx="${st[0]}" cy="${st[1]}" r=".45"/><text x="${st[0]}" y="${st[1]+1.5}">Start</text>`;
 for(const[t,x,y,w,h]of m.rooms){let by=0,bs=1e9;for(let k=0;k<h;k++){let c=Math.abs(k-(h-1)/2)*.5;for(let i=0;i<w;i++)for(const d of[0,1])if('oO'.includes(at(x+i,y+k+(d?-1:0))))c+=d?.3:1;if(Math.abs(y+k-st[1])<2.6&&Math.abs(x+w/2-st[0])<t.length*.3+2)c+=12-Math.abs(y+k-st[1])*2;if(c<bs){bs=c;by=k}}
  const fz=n=>Math.min(1.3,n/(t.length*.62)),up=fz(w)<.85&&h>w,X=x+w/2,Y=up?y+h*(st[0]>=x&&st[0]<x+w&&st[1]>=y&&st[1]<y+h?.32:.5):y+by+.9;
  s+=`<text class="rn" x="${X}" y="${Y}" style="font-size:${fz(up?h:w).toFixed(2)}px"${up?` transform="rotate(-90 ${X} ${Y})" dy=".35em"`:''}>${t}</text>`}
 const X=x0-1,Y=y0-1.6;PLANS[n+1]={name:m.name,size:`${m.rooms.length} room${m.rooms.length>1?'s':''}, ${win.length} ${n>9&&n<15?'gaps in the fence':'windows'}, ${floor} tiles of open floor.`,svg:`<svg class="plan" viewBox="${X} ${Y} ${x1-x0+2} ${y1-y0+2.6}" role="img" aria-label="${m.name} blueprint">${s}</svg>`}});
return PLANS};
