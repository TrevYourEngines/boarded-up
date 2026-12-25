# the real WebKit engine (what iPhones use): the game inside a full-screen frame, as in Open Relay. python3.12 wkgame.py game.html out
import gi,sys,json
gi.require_version('Gtk','3.0');gi.require_version('WebKit2','4.1')
from gi.repository import Gtk,WebKit2 as W,GLib
src=open(sys.argv[1]).read();o=sys.argv[2]
page='<!DOCTYPE html><body style="margin:0"><iframe id="game" style="position:fixed;inset:0;width:100%;height:100%;border:0"></iframe><script>document.getElementById("game").srcdoc='+json.dumps(src).replace('</','<\\/')+'</script>'
JS="""(()=>{const w=document.getElementById('game').contentWindow;try{const G=w.__game;G.manual(true);G.CFG.mode='night';G.apply('fx');G.play();const S=G.S;S.round=2;S.at=G.ROUTE[2];if(S.M.deep)G.descend();S.calm=0;for(let i=0;i<300;i++){S.p.inv=1;S.p.hp=60;G.step()}for(let i=0;i<8;i++){G.spawnZ();const z=S.z[S.z.length-1],a=i*.8;z.st='hunt';z.w=null;z.x=S.p.x+Math.cos(a)*64;z.y=S.p.y+Math.sin(a)*70}G.step();S.warp=S.roundN=0;const px0=0,px=w.document.getElementById('cv').getContext('2d'),T=()=>{let t=w.performance.now();for(let i=0;i<40;i++){G.render();px.getImageData(0,0,1,1)}return((w.performance.now()-t)/40).toFixed(1)};T();let f='all '+T();G.CFG.fx=false;f+=', simple '+T();G.CFG.fx=true;const P=w.CanvasRenderingContext2D.prototype,D=P.drawImage;let on='';P.drawImage=function(...a){const m=this.globalCompositeOperation,c=this.canvas,q=a[0];if(on==='mul'&&m==='multiply'&&c.width>150)return;if(on==='self'&&q===c)return;if(on==='copy'&&m==='copy')return;if(on==='add'&&m==='lighter'&&c.width>150&&q.width<120&&q.width>64)return;if(on==='cast'&&q.width===20&&q.height===44)return;if(on==='beam'&&q.width===96)return;D.apply(this,a)};for(on of['','mul','self','copy','add','cast','beam'])f+=', no '+on+' '+T();P.drawImage=D;w.setTimeout(()=>{G.render()},300);G.hud();document.title='R '+f+' map '+G.MP.name}catch(e){document.title='R ERROR '+e.message}})()"""
w=Gtk.OffscreenWindow();w.set_default_size(393,739);v=W.WebView();v.set_size_request(393,739);w.add(v);w.show_all()
v.get_settings().set_enable_write_console_messages_to_stdout(True)
def title(v,_):
    t=v.get_title() or ''
    if t.startswith('R '):
        print(o,W.get_major_version(),W.get_minor_version(),t,flush=True)
        GLib.timeout_add(600,lambda:v.get_snapshot(W.SnapshotRegion.VISIBLE,W.SnapshotOptions.NONE,None,done) and False)
def done(v,r): v.get_snapshot_finish(r).write_to_png(o+'.png');Gtk.main_quit()
v.connect('notify::title',title);v.connect('load-changed',lambda v,e:e==W.LoadEvent.FINISHED and GLib.timeout_add(2500,lambda:v.run_javascript(JS,None,None) and False))
v.load_html(page,'https://localhost/');GLib.timeout_add(40000,Gtk.main_quit);Gtk.main()
