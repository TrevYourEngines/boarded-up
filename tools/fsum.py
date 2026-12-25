import sys,json
T={}
for l in sys.stdin:
 for k,v in json.loads(l[:l.rindex('}')+1]).items():
  q=T.setdefault(k,[0,0,0,0]);[q.__setitem__(i,q[i]+v[i]) for i in range(4)]
for k,q in sorted(T.items()):print(f'{k:28} n{q[0]:4} damage {q[1]/q[0]:6.0f} secs {q[2]/q[0]:5.1f} stuck {q[3]}')
