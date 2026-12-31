// Markdown to HTML, as far as docs/ uses it: headings, lists, bold, code and links. sections(text) splits at ##
const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const inline=t=>esc(t).split(/(`[^`]+`)/).map((q,i)=>i%2?`<code>${q.slice(1,-1)}</code>`:q.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,'<a href="$2">$1</a>')).join('');
const html=t=>{let o='',list=0;for(const l of t.split('\n')){const li=/^- (.*)/.exec(l),h=/^### (.*)/.exec(l);if(!li&&list){o+='</ul>';list=0}if(li){if(!list){o+='<ul>';list=1}o+=`<li>${inline(li[1])}</li>`}else if(h)o+=`<h3>${inline(h[1])}</h3>`;else if(l.trim())o+=`<p>${inline(l)}</p>`}return o+(list?'</ul>':'')};
const sections=t=>t.split(/^## /m).slice(1).map(s=>{const i=s.indexOf('\n');return{h:esc(s.slice(0,i).trim()),html:html(s.slice(i+1))}});
module.exports={html,sections};
