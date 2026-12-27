# Turns plans.py into the tile rows and room data the game reads: deep.txt and floors.json.
# Lamps, wall runs for decoration and blood spots are placed by rule, so a changed plan needs no hand-placed coordinates.
import json,os,random
D=os.path.dirname(os.path.abspath(__file__))+'/../data/'
from plans import *
rows=[];data=[]
for n in ORDER+CUTS+WOODS+TRAIN+TOWER+LABS+TRIAL:
 q=build(n);W,H=q['w']+3,q['h']+3;G=[[',']*W for _ in range(H)];own=q['own']
 for x,y in list(own)+list(q['door']):
  for i in(-1,0,1):
   for j in(-1,0,1):G[y+j][x+i]='#'
 for x,y in own:G[y][x]='.'
 for x,y in q['door']:G[y][x]=':'
 if q.get('push'):
  for k,d in enumerate(q['doors']):
   for x,y in d:G[y][x]='bcd'[k]
 for (x,y),c in q['blk'].items():G[y][x]=c
 for x,y in q['wins']:
  a,b=next((a,b) for a,b in N4 if (x+a,y+b) in own);G[y][x]='W'
  for k in(1,2):assert G[y-b*k][x-a*k]==',',(n,'window needs open ground outside',x,y,G[y-b*k][x-a*k])
 x,y=q['exit']
 for i in range(3):G[y][x+i]='a'
 px,py=q['P'];G[py][px]='P'
 areas=[]
 for k in range(len(q['rooms'])):
  rs=[]
  for y in sorted({c[1] for c,v in own.items() if v==k}):
   xs=sorted(c[0] for c,v in own.items() if v==k and c[1]==y);a=xs[0];p=a
   for x in xs[1:]+[999]:
    if x!=p+1:
     m=next((r for r in rs if r[0]==a and r[2]==p-a+1 and r[1]+r[3]==y),None)
     if m:m[3]+=1
     else:rs.append([a,y,p-a+1,1])
     a=x
    p=x
  areas+=[[k]+r for r in rs]
 walk=q['walk'];rnd=random.Random(n);lamps=[]
 for k in range(len(q['rooms'])):
  cs=sorted(c for c in own if own[c]==k and c in walk);left=set(cs)
  while left:
   best=max(cs,key=lambda c:(sum(1 for d in left if (c[0]-d[0])**2+(c[1]-d[1])**2<=17),-abs(c[0]-q['w']/2)*.01));got={d for d in left if (best[0]-d[0])**2+(best[1]-d[1])**2<=17}
   if len(got)<6 and lamps:break
   left-=got;lamps.append([best[0]+.5,best[1]+.5]+([1] if len(lamps)%5==4 else []))
 runs=[]
 for y in range(H-1):
  a=None
  for x in range(W+1):
   ok=x<W and G[y][x]=='#' and G[y+1][x] in '.PoO' and 'a' not in (G[y][x-1],G[y][min(W-1,x+1)])
   if ok and a is None:a=x
   if not ok and a is not None:
    runs.append([own[(a,y+1)],a,y,x-a]);a=None
 blood=[list(rnd.choice(sorted(walk&set(own)))) for _ in range(3)]
 rows.append('\n'.join(''.join(r) for r in G));data.append(dict(rooms=[r['n'] for r in q['rooms']],areas=areas,lamps=lamps,runs=runs,blood=blood,P=[px,py]))
open(D+'deep.txt','w').write('\n\n'.join(rows));open(D+'floors.json','w').write(json.dumps(data,separators=(',',':')));print(len(json.dumps(data)),[len(d['lamps']) for d in data])
