// makes the design guide from the game and docs/ into out/guide/. See "Design guide" in docs/developing.md
//   node guide/build.js                everything but the play views of the 30 floors
//   node guide/build.js --play         those too. They come out different every time
//   node guide/build.js --last <dir>   the guide as it was last published: its pictures fill in, and the end lists what changed
const fs=require('fs'),path=require('path'),{URL,ROOT,chromium,VERSION}=require('./game'),facts=require('./facts'),blueprints=require('./blueprints'),measure=require('./dps'),shots=require('./pictures'),{sections}=require('./rules');
const arg=process.argv.slice(2),LAST=arg.includes('--last')?arg[arg.indexOf('--last')+1]:'',OUT=path.join(ROOT,'out','guide'),read=f=>fs.readFileSync(path.join(ROOT,f),'utf8'),made=new Set();
const save=(n,d)=>{made.add('img/'+n);fs.writeFileSync(path.join(OUT,'img',n),d)};
(async()=>{fs.rmSync(OUT,{recursive:true,force:true});fs.mkdirSync(path.join(OUT,'img'),{recursive:true});
const b=await chromium.launch(),page=async()=>{const p=await b.newPage();p.on('pageerror',e=>{throw e});await p.addInitScript(()=>localStorage.setItem('bu_cfg','{"mode":"night","holiday":false}'));await p.goto(URL);await p.waitForTimeout(500);return p};
const p=await page(),{data,art}=await facts(p);data.version=VERSION;for(const k in art)save(k+'.png',Buffer.from(art[k].split(',')[1],'base64'));
const plans=await blueprints(p);await p.close();
const jobs=[measure(b,URL),shots.maps(b,URL,save),shots.dawn(b,URL,save),shots.hands(b,URL,save)];if(arg.includes('--play'))jobs.push(shots.play(b,URL,save));const[dps]=await Promise.all(jobs);await b.close();
const J=(n,v)=>`const ${n}=${JSON.stringify(v)};\n`;
fs.writeFileSync(path.join(OUT,'data.js'),'// made by guide/build.js. Do not edit\n'+J('GAME',data)+J('DPS',dps)+J('PLANS',plans)+J('RULES',sections(read('docs/design.md')))+J('TOTRY',sections(read('docs/to-try.md')))+['floors','guns','daybreak','art'].map(f=>read(`guide/texts/${f}.js`)).join('')+read('src/042-gun-parts.js'));
fs.copyFileSync(path.join(ROOT,'guide','page.html'),path.join(OUT,'index.html'));made.add('index.html').add('data.js');
/* pictures the page asks for: made now, or kept from the last time */
const src=read('guide/page.html')+read('guide/texts/art.js'),want=new Set([...src.matchAll(/img\/([\w-]+\.\w+)/g)].map(m=>'img/'+m[1]).concat([...read('guide/texts/art.js').matchAll(/(?:now|old):'([\w-]+)'/g)].map(m=>`img/${m[1]}.jpg`)));
if(LAST){for(const f of fs.readdirSync(path.join(LAST,'img')))if(!made.has('img/'+f))fs.copyFileSync(path.join(LAST,'img',f),path.join(OUT,'img',f));
 const same=f=>{const o=path.join(LAST,f);return fs.existsSync(o)&&fs.readFileSync(o).equals(fs.readFileSync(path.join(OUT,f)))};console.log('changed since the last time:\n'+[...made].filter(f=>!same(f)).join('\n'))}
const gone=[...want].filter(f=>!fs.existsSync(path.join(OUT,f)));if(gone.length)console.log((LAST?'missing':'not made here, kept with the published guide')+': '+gone.length+' pictures'+(LAST?'\n'+gone.join('\n'):''));
console.log('guide for '+VERSION+' in out/guide/')})().catch(e=>{console.error(e);process.exit(1)});
