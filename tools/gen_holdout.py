# Lays out the four Holdout maps after the hotel and writes data/holdout.json. Every plan is checked: each room has at least two
# ways out, everything can be reached, and nothing blocks a door, a window or the foot of the stairs.
# python3 tools/gen_holdout.py --show also prints the maps as text.
# rooms: name and rectangles x, y, w, h (cut takes the corners off), or a circle. blocks: furniture as kind, x, y, w, h.
# doors: letter, the two rooms, how far along their shared wall (0 to 1), price. wins and items: room, side, how far along.
# stairs: x, y of the lower flight and of the upper one, three wide and two deep.
import json,collections,os,random,sys
def R(n,*rects,cut=0,circ=None):return dict(n=n,rects=rects,cut=cut,circ=circ)
M={}
M['water']=dict(size=(37,33),rooms=[
 R('Storm drain',(3,25,13,5)),R('Pump hall',(3,9,8,15)),R('Long tunnel',(3,3,31,4),(3,7,4,1)),R('Cistern',circ=(19,15,7)),R('Filter beds',(27,8,7,14)),R('Sluice',(17,26,17,4),(27,23,7,3))],
 start=(9,28),blocks=[('pump',6,11,2,2),('pump',6,16,2,2),('pump',6,20,2,2),('pool',17,13,4,4),('pool',29,10,3,4),('pool',29,16,3,4),('crates',4,28,3,1),('pipe',12,4,4,1),('pipe',22,4,4,1),('crates',22,28,2,1),('casks',13,26,2,1)],
 doors=[('a',0,1,.4,750),('b',0,5,.5,750),('c',1,2,.2,1000),('d',1,3,.5,1000),('e',2,3,.5,1250),('f',2,4,.6,1250),('g',3,4,.5,1000),('h',4,5,.6,1000)],
 wins=[(0,'W',.5),(0,'S',.35),(0,'S',.85),(1,'W',.2),(1,'W',.8),(2,'N',.2),(2,'N',.65),(2,'E',.5),(3,'S',.5),(4,'E',.25),(4,'E',.8),(5,'S',.35),(5,'S',.85)],
 items={'1':(0,'N',.25),'R':(0,'N',.8),'2':(1,'W',.5),'3':(1,'E',.1),'G':(2,'N',.42),'Q':(2,'S',.5),'4':(2,'N',.85),'X':[(4,'W',.8),(1,'E',.9)],'U':(3,'N',.2),'D':(3,'N',.85),'5':(4,'N',.3),'F':(4,'E',.5),'A':(5,'N',.35),'H':(5,'E',.6),'6':(5,'N',.05)},
 drains=[(7,14),(19,11),(15,16),(23,17),(28,14),(20,27),(11,26),(18,5)],
 )
M['woods']=dict(size=(38,36),rooms=[
 R('Trailhead',(4,26,11,7),cut=2),R('Deer trail',(4,3,4,14),(4,17,5,8)),R('Ranger cabin',(9,3,10,6)),R('Lookout',(20,3,6,6),cut=1),R('Campfire',(10,10,16,15),cut=4),R('Creek',(27,3,5,13),(29,13,5,11),(27,23,7,10)),R('Boathouse',(16,26,10,7))],
 start=(9,30),blocks=[('hearth',17,16,2,2),('log',14,14,3,1),('log',20,20,3,1),('rock',13,19,2,2),('oak',21,12,2,2),('stove',10,4,1,1),('cot',16,4,2,1),('cot',16,7,2,1),('bench',12,5,3,2),('rock',22,5,2,2),('log',5,10,2,1),('oak',28,7,2,2),('rock',31,18,2,2),('canoe',29,27,3,1),('canoe',19,29,3,1),('drums',23,27,1,1),('drums',17,31,1,1),('tent',7,28,3,2)],
 doors=[('a',0,1,.5,750),('b',0,6,.5,750),('c',1,4,.5,1000),('d',1,2,.5,1000),('e',2,4,.4,1000),('f',2,3,.6,1250),('g',3,5,.5,1250),('h',4,5,.6,1250),('i',5,6,.6,1000)],
 wins=[(0,'W',.4),(0,'S',.25),(0,'S',.85),(1,'W',.2),(1,'W',.75),(2,'N',.6),(3,'N',.5),(1,'N',.5),(5,'N',.5),(5,'E',.15),(5,'E',.6),(5,'S',.5),(6,'S',.3),(6,'S',.85)],
 items={'1':(0,'E',.1),'R':(0,'N',.8),'2':(1,'E',.4),'3':(1,'E',.05),'G':(2,'N',.2),'U':(2,'N',.9),'4':(3,'S',.5),'Q':(3,'N',0),'X':[(5,'E',.0),(4,'W',.6)],'D':(4,'N',.75),'5':(4,'N',.1),'F':(5,'W',.75),'6':(5,'E',.85),'A':(6,'N',.5),'H':(6,'N',.95)},
 )
M['yard']=dict(size=(37,43),rooms=[
 R('Waiting room',(3,28,10,10)),R('Ticket hall',(3,16,10,11)),R('Baggage',(5,7,8,8)),R('Platform',(14,3,5,37)),R('Coach',(20,8,5,12)),R('Dining car',(20,21,5,15)),R('Freight yard',(20,3,14,4),(26,7,8,16)),R('Signal house',(26,24,8,8)),R('Buffers',(20,37,14,3),(26,33,8,4))],
 start=(8,35),blocks=[('pew',5,31,4,1),('pew',5,33,4,1),('kiosk',6,20,4,3),('bags',8,10,2,3),('bags',16,9,1,2),('pew2',16,20,1,3),('bags',16,31,1,2),('seats',20,10,1,2),('seats',24,10,1,2),('seats',20,15,1,2),('seats',24,15,1,2),('cafe',20,24,1,1),('cafe',24,24,1,1),('cafe',20,31,1,1),('cafe',24,31,1,1),('cafe',20,33,1,1),('drums',26,13,1,1),('crates',26,18,2,1),('levers',29,27,3,2),('drums',28,35,1,1)],
 doors=[('a',0,1,.4,750),('b',0,3,.5,750),('c',1,2,.4,750),('d',3,8,.5,1000),('e',2,3,.5,1000),('f',3,4,.45,1000),('g',4,6,.5,1000),('h',6,7,.98,1250),('i',3,5,.55,1000),('j',5,7,.55,1000),('k',7,8,.4,1000)],
 wins=[(0,'W',.25),(0,'S',.6),(0,'W',.8),(1,'W',.5),(2,'W',.5),(2,'N',.4),(3,'N',.5),(3,'S',.5),(6,'N',.6),(6,'E',.3),(6,'E',.85),(7,'E',.5),(8,'E',.6),(8,'S',.4)],
 items={'1':(0,'N',.05),'R':(0,'S',.15),'2':(1,'N',.95),'A':(1,'W',.15),'3':(2,'N',.9),'4':(3,'W',.05),'H':(3,'W',.97),'G':(6,'N',.15),'X':[(8,'E',.15),(6,'W',.9)],'D':(6,'E',.05),'5':(6,'E',.6),'Q':(7,'N',.1),'U':(7,'E',.3),'6':(7,'E',.9),'F':(2,'W',.95)},
 track=[30,3,23])
M['tower']=dict(size=(34,61),floors=[(0,19,'STREET'),(19,40,'OFFICES'),(40,61,'ROOF')],rooms=[
 R('Lobby',(3,3,11,13)),R('Mail room',(15,3,9,5)),R('Security',(15,9,5,7)),R('Loading bay',(25,3,6,13),(21,9,4,7)),
 R('Open office',(3,22,14,6),(3,28,6,10)),R('Boardroom',(10,29,9,9)),R('Server room',(18,22,6,6)),R('Long hall',(25,22,6,16),(20,29,5,5)),
 R('Helipad',circ=(11.5,50.5,7.5)),R('Antenna deck',(20,43,11,7)),R('Plant room',(20,51,11,7))],
 start=(8,12),blocks=[('desk',6,9,4,2),('plant2',12,14,1,1),('sofa',4,14,2,1),('fold',17,5,4,1),('crates',26,10,2,2),('cube',5,24,3,1),('cube',11,24,3,1),('cube',5,31,3,1),('mess',12,32,4,1),('mess',12,34,4,1),('servers',20,26,2,2),('plant2',27,29,1,1),('mast',24,46,3,1),('cooler',22,53,3,2)],
 doors=[('a',0,1,.4,750),('b',0,2,.5,750),('c',1,3,.5,1000),('d',2,3,.5,750),('e',4,5,.7,1000),('f',4,6,.5,1000),('g',6,7,.3,1000),('h',5,7,.3,1000),('i',8,9,.8,1250),('j',9,10,.4,1000),('k',8,10,.2,1000)],
 stairs=[(5,3,4,36),(27,3,27,36),(19,22,10,55),(27,22,26,56)],
 wins=[(0,'W',.5),(0,'S',.3),(0,'S',.8),(1,'N',.4),(2,'S',.5),(3,'E',.6),(4,'W',.3),(4,'W',.8),(5,'S',.5),(4,'N',.35),(7,'E',.35),(7,'E',.75),(8,'W',.5),(8,'N',.5),(9,'N',.4),(9,'E',.5),(10,'E',.4)],
 items={'1':(0,'W',.15),'R':(0,'W',.9),'2':(1,'N',.9),'3':(3,'E',.25),'X':[(3,'S',.3),(8,'S',.9)],'A':(4,'N',.75),'H':(4,'S',.9),'4':(5,'N',.1),'Q':(5,'W',.9),'5':(7,'E',.1),'G':(9,'N',.8),'D':(9,'W',.1),'U':(10,'E',.8),'6':(10,'W',.8),'F':(7,'S',.9)},
 glass=[(9,22,1,2),(9,26,1,2)],lifts=[(10,2),(20,28)])
D4=[(1,0),(-1,0),(0,1),(0,-1)];SIDE=dict(N=(0,-1),S=(0,1),W=(-1,0),E=(1,0))
HARD={'rock','oak','pump','servers','kiosk','boiler','hearth'} # these stop bullets too
def build(k,m):
 W,H=m['size'];ro={};name=lambda i:m['rooms'][i]['n']
 for i,r in enumerate(m['rooms']):
  s=set()
  if r['circ']:
   cx,cy,q=r['circ'];s={(x,y) for x in range(W) for y in range(H) if (x+.5-cx)**2+(y+.5-cy)**2<q*q}
  for x,y,w,h in r['rects']:s|={(a,b) for a in range(x,x+w) for b in range(y,y+h) if min(a-x,x+w-1-a)+min(b-y,y+h-1-b)>=r['cut']}
  for t in s:
   assert t not in ro and 2<t[0]<W-3 and 2<t[1]<H-3,(k,'overlap or edge',r['n'],t);ro[t]=i
 for t,i in ro.items():
  for d in D4:
   q=(t[0]+d[0],t[1]+d[1]);assert ro.get(q,i)==i,(k,'no wall between',name(i),name(ro[q]),q)
 g={t:'.' for t in ro}
 for x,y in ro:
  for a in(-1,0,1):
   for b in(-1,0,1):g.setdefault((x+a,y+b),'#')
 for x,y in m.get('lifts',[]):
  for a in(0,1):assert g.get((x+a,y))=='#' and g.get((x+a,y+1))=='.',(k,'lift',x,y);g[x+a,y]='L'
 def fill(c,x,y,w,h):
  for a in range(x,x+w):
   for b in range(y,y+h):assert g.get((a,b))=='.',(k,c,a,b,g.get((a,b)));g[a,b]=c
 for kind,x,y,w,h in m['blocks']:fill('O' if kind in HARD else 'o',x,y,w,h)
 for q in m.get('glass',[]):fill('o',*q)
 links=[]
 for x,y,X,Y in m.get('stairs',[]):
  fill('s',x,y,3,2);fill('s',X,Y,3,2)
  for a in range(3):assert g[x+a,y+2]==g[X+a,Y-1]=='.',(k,'foot of the stairs',x,y,X,Y)
  links+=[[x,y,3,X,Y-1,1],[X,Y+1,3,x,y+2,-1]]
 join=[]
 for d,a,b,f,c in m['doors']:
  o=[]
  for (x,y),v in sorted(g.items(),key=lambda q:(q[0][1],q[0][0])):
   for dx,dy in((1,0),(0,1)):
    P=[(x,y),(x+dy,y+dx)]
    if all(g.get(p)=='#' and g.get((p[0]-dx,p[1]-dy))=='.'==g.get((p[0]+dx,p[1]+dy)) and {ro[p[0]-dx,p[1]-dy],ro[p[0]+dx,p[1]+dy]}=={a,b} for p in P):o.append(P)
  assert o,(k,'no place for door',d,name(a),name(b));P=o[min(len(o)-1,int(f*len(o)))]
  for p in P:g[p]=d
  join.append((a,b,c))
 def spot(i,side,f,out,gap):
  dx,dy=SIDE[side];o=[(x+dx,y+dy) for (x,y),r in sorted(ro.items()) if r==i and g[x,y]=='.' and g.get((x+dx,y+dy))=='#' and (not out or ((x+2*dx,y+2*dy) not in g and (x+3*dx,y+3*dy) not in g))]
  o=[p for p in o if all(abs(p[0]-q[0])+abs(p[1]-q[1])>gap for q,v in g.items() if v not in '#.oOs')]
  assert o or gap>1,(k,'no room for a window or item',name(i),side)
  return o[min(len(o)-1,int(f*len(o)))] if o else spot(i,side,f,out,gap-1)
 for i,s,f in m['wins']:g[spot(i,s,f,True,3)]='W'
 for c,l in m['items'].items():
  for i,s,f in(l if isinstance(l,list) else [l]):g[spot(i,s,f,False,3)]=c
 assert set(m['items'])==set('123456HQDFRGUAX'),k
 st=m['start'];assert g[st]=='.',(k,'start');g[st]='P'
 door=lambda v:len(v)==1 and 'a'<=v<='k'
 walk={p for p,v in g.items() if v in '.sP' or door(v)};J=collections.defaultdict(list)
 for x,y,w,X,Y,_ in links:
  for a in range(w):J[x+a,y].append((X+a,Y))
 seen={st};q=[st]
 while q:
  c=q.pop()
  for t in [(c[0]+d[0],c[1]+d[1]) for d in D4]+J[c]:
   if t in walk and t not in seen:seen.add(t);q.append(t)
 assert seen==walk,(k,'cannot be reached',sorted(walk-seen)[:5])
 near=collections.defaultdict(set)
 for a,b,_ in join:near[a].add(b);near[b].add(a)
 for x,y,X,Y in m.get('stairs',[]):a,b=ro[x,y],ro[X,Y];near[a].add(b);near[b].add(a)
 for i in range(len(m['rooms'])):assert len(near[i])>1,(k,'dead end',name(i))
 rows=[[g.get((x,y),',') for x in range(W)] for y in range(H)]
 rows=[''.join('#' if c=='L' else c for c in r) for r in rows];G=lambda x,y:g.get((x,y),',')
 areas=[]
 for i in range(len(m['rooms'])):
  rs=[]
  for y in sorted({c[1] for c,v in ro.items() if v==i}):
   xs=sorted(c[0] for c,v in ro.items() if v==i and c[1]==y);a=p=xs[0]
   for x in xs[1:]+[999]:
    if x!=p+1:
     r=next((r for r in rs if r[0]==a and r[2]==p-a+1 and r[1]+r[3]==y),None)
     if r:r[3]+=1
     else:rs.append([a,y,p-a+1,1])
     a=x
    p=x
  areas+=[[i]+r for r in rs]
 lamps=[]
 for i in range(len(m['rooms'])):
  left={c for c in walk if ro.get(c)==i};first=True
  while left:
   b=max(sorted(left),key=lambda c:sum((c[0]-d[0])**2+(c[1]-d[1])**2<=17 for d in left));got={d for d in left if (b[0]-d[0])**2+(b[1]-d[1])**2<=17}
   if len(got)<7 and not first:break
   first=False;left-=got;lamps.append([b[0]+.5,b[1]+.5]+([1] if len(lamps)%5==4 else []))
 runs=[]
 for y in range(H-1):
  a=None
  for x in range(W+1):
   ok=G(x,y)=='#' and G(x,y+1) in '.PoO' and all(G(x+e,y) in '#,.oO' for e in(-1,1))
   if ok and a is None:a=x
   if not ok and a is not None:runs.append([ro[a,y+1],a,y,x-a]);a=None
 rnd=random.Random(k);blood=[list(rnd.choice(sorted(p for p in walk if p in ro))) for _ in range(5)]
 cost={d[0]:d[4] for d in m['doors']};area=len(ro);sz=collections.Counter(ro.values())
 print(k,'tiles',area,'windows',len(m['wins']),'rooms',{name(i):sz[i] for i in sz})
 o=dict(rows=rows,rooms=[r['n'] for r in m['rooms']],areas=areas,cost=cost,links=links,floors=[[a,b] for a,b,_ in m.get('floors',[(0,H,'')])],lamps=lamps,runs=runs,blood=blood,f=[list(b) for b in m['blocks']])
 if 'floors' in m:o['storeys']=[f[2] for f in m['floors']]
 for e in('drains','track','glass','lifts'):
  if e in m:o[e]=m[e]
 if '--show' in sys.argv:print('\n'.join(rows))
 return o
out={k:build(k,m) for k,m in M.items()}
s=json.dumps(out,separators=(',',':'));assert "'" not in s and '`' not in s
open(os.path.dirname(os.path.abspath(__file__))+'/../data/holdout.json','w').write(s);print(len(s),'bytes')
