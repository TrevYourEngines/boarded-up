// a readable copy of the game in a temporary folder, with the lists the guide needs on window.__x. Nothing in the repository changes
const fs=require('fs'),os=require('os'),path=require('path'),cp=require('child_process'),{ROOT,chromium}=require('../tests/lib');
const T=fs.mkdtempSync(path.join(os.tmpdir(),'bu-guide-')),FILE=path.join(T,'index.html');
for(const f of['src','data','build.py','CHANGELOG.md'])fs.cpSync(path.join(ROOT,f),path.join(T,f),{recursive:true});
cp.execFileSync('python3',['build.py','--readable'],{cwd:T,stdio:'pipe'});
const h=fs.readFileSync(FILE,'utf8');if(h.split('window.__game={').length!==2)throw Error('no window.__game in the build');
fs.writeFileSync(FILE,h.replace('window.__game={','window.__x={BOSS,bossAt,bossArt,PUPS,WALLGUN,PERK,GUNS,CARDS,FAM,PAIRS,RISKS,MODCOST,STALLS,ROUTE,MODES,chr,dog,GUNPOOL,MAPS,bossFloor,GA,TAPE,GOODS,LIGHTSAT,FIXUPS};window.__game={'));
process.on('exit',()=>fs.rmSync(T,{recursive:true,force:true}));
module.exports={FILE,URL:'file://'+FILE,ROOT,chromium,VERSION:/^## (\d+\.\d+\.\d+)/m.exec(fs.readFileSync(path.join(ROOT,'CHANGELOG.md'),'utf8'))[1]};
