/* ===== 9. Interface ===== */
const last={};const set=(id,v)=>{if(last[id]!==v){last[id]=v;$(id).innerHTML=v}};
const topBar=()=>{const p=S.p,h=Math.max(0,Math.ceil(p.hp));return`<div class="ln"><span>${MP.name}</span><b>$${S.points}</b></div><div class="hp${p.hp>p.maxHp*.4?'':' low'}" role="img" aria-label="Health ${h} of ${p.maxHp}"><i style="width:${Math.min(100,Math.ceil(100*h/p.maxHp))}%"></i><b>${h} / ${p.maxHp}</b></div>`};
function hud(){
 if(!S)return;const w=S.guns[S.cur];document.body.classList.toggle('boss',!!S.boss);set('rd',String(S.M.deep?floorNo():S.round||1));set('pts',S.M.deep?topBar():String(S.points));set('gun',gname(w)+(w.two?glyph(TWO[w.two].i):'')+MODS.filter(k=>mod(w,k)).map(k=>icon(k)).join(''));set('mag',S.reload>0?'RELOAD':w.mag<=0&&!selfReload()?'PRESS R':w.mag+' <small style="font-size:14px;color:#a9a694">/ '+maxMag(w)+'</small>');
 {const talk=radioOn(),on=mode==='play'&&(talk||NEWS.length>0),e=$('say');if(e.hidden===on)e.hidden=!on;e.classList.toggle('news',!talk);if(on)set('say',talk?'<b>'+(S.who&&S.said===S.line?S.who.toUpperCase():S.pa?'SPEAKER':S.own?'RADIO, YOUR VOICE':'RADIO')+'</b> '+S.line:newsText())}
 set('perks',Object.keys(S.perks).map(k=>`<b style="background:${PERK[k].c}" title="${PERK[k].n}">${k}</b>`).join('')+(S.key?`<b class="key" role="img" aria-label="You carry a key">${glyph(KEYGLYPH)}</b>`:''));
 set('fx',(S.insta>0?`<b style="background:#b8352b">INSTA-KILL ${Math.ceil(S.insta)}</b>`:'')+(S.dbl>0?`<b style="background:#a87a1c">2X POINTS ${Math.ceil(S.dbl)}</b>`:'')+(S.M.cards&&racing()?'<b style="background:#2f7fa8">SLIPSTREAM</b>':'')+(jobText()?`<b style="background:#5a4a1c">${jobText()}</b>`:''));
 set('bgren',(has('molo')?'FIRE':'NADE')+'<br>'+S.gren);$('bgren').classList.toggle('hot',has('molo'));$('bgren').classList.toggle('idle',S.gren<1);$('bswap').classList.toggle('idle',S.guns.length<2&&!holding());set('bswap',holding()?'DROP<br>FUSE':S.guns[1]?'SWAP<br>'+GUNS[S.guns[1-S.cur].id].n.split(' ')[0]:'SWAP');
 const u=mode==='play'?useInfo():null,b=$('use');if(b.hidden!==!u)b.hidden=!u;if(u){set('use',u.t+(u.cost?(S.M.deep?' for $':' ')+u.cost:'')+(u.sub?`<small>${u.sub}</small>`:''));b.className=u.ok?'':'no'}
}
function miniMap(){const k=7,c=mkc(COLS*k,ROWS*k),m=c.getContext('2d');for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){const h=at(x,y);m.fillStyle=h===','?'#18221c':h==='o'||h==='O'?'#5a4632':h==='W'?'#6fb0ff':h==='s'?(y+x&1?'#e8dcc0':'#8a7a60'):isDoor(h)?(S.open[h]?MP.deep?'#5dff8a':'#4a4f5a':'#c98a3a'):isFloor(h)?MP.mini[roomOf(x,y)]:'#23202a';m.fillRect(x*k,y*k,k,k)}
 m.font='700 9px monospace';m.textAlign='center';for(const i of ITEMS){if(i.c==='X'&&i!==BOXES[S.box.spot])continue;m.fillStyle='#000';m.fillRect(i.x*k-2,i.y*k-2,11,11);m.fillStyle=PERK[i.c]?'#ffb0a0':WALLGUN[i.c]?'#fff2b0':'#a0ffd0';m.fillText(i.c,i.x*k+3.5,i.y*k+7)}
 if(S.mach){const x=S.mach.x/TS*k,y=S.mach.y/TS*k-4;m.fillStyle='#000';m.fillRect(x-6,y-6,12,12);m.fillStyle='#ff5a5a';m.fillRect(x-1,y-4,3,9);m.fillRect(x-4,y-1,9,3)}
 if(S.bench){m.fillStyle='#000';m.fillRect(S.bench.x/TS*k-6,S.bench.y/TS*k-10,12,12);m.fillStyle='#ffb14a';m.fillText('A',S.bench.x/TS*k,S.bench.y/TS*k-1)}
 if(S.smith){m.fillStyle='#000';m.fillRect(S.smith.x/TS*k-6,S.smith.y/TS*k-10,12,12);m.fillStyle='#c8a8ff';m.fillText('U',S.smith.x/TS*k,S.smith.y/TS*k-1)}
 if(S.vault){m.fillStyle='#000';m.fillRect(S.vault.x/TS*k-6,S.vault.y/TS*k-10,12,12);m.fillStyle='#c9a04e';m.fillRect(S.vault.x/TS*k-4,S.vault.y/TS*k-9,8,11);m.fillStyle='#000';m.fillRect(S.vault.x/TS*k+1,S.vault.y/TS*k-4,2,2)}
 if(MP.floors.length>1){m.fillStyle='#e8dcc0';MP.floors.forEach((f,i)=>m.fillText((MP.storeys||['DOWNSTAIRS','UPSTAIRS'])[i],COLS*k/2,f[0]*k+9))}
 m.fillStyle='#fff';m.fillRect(S.p.x/TS*k-2,S.p.y/TS*k-2,5,5);return c}
