import json,random,sys
P={'V':[(0,0,0),(1,0,0),(0,1,0)],'L':[(0,0,0),(1,0,0),(2,0,0),(0,1,0)],'T':[(0,0,0),(1,0,0),(2,0,0),(1,1,0)],'Z':[(0,0,0),(1,0,0),(1,1,0),(2,1,0)],'A':[(0,0,0),(1,0,0),(1,1,0),(1,1,1)],'B':[(0,0,0),(1,0,0),(1,1,0),(0,0,1)],'Y':[(0,0,0),(1,0,0),(0,1,0),(0,0,1)]}
def rots():
    R=[];I=[(1,0,0),(0,1,0),(0,0,1)]
    import itertools
    for p in itertools.permutations(range(3)):
        for s in itertools.product((1,-1),repeat=3):
            m=[[0]*3 for _ in range(3)]
            for i in range(3): m[i][p[i]]=s[i]
            d=sum((1 if (i,j,k) in((0,1,2),(1,2,0),(2,0,1)) else -1)*m[0][i]*m[1][j]*m[2][k] for i,j,k in itertools.permutations(range(3)))
            if d==1:R.append(m)
    return R
RS=rots(); ap=lambda m,v:tuple(sum(m[i][j]*v[j] for j in range(3)) for i in range(3))
def solve(S,seed=1,limit=400000):
    S=frozenset(S); assert len(S)==27,len(S); rnd=random.Random(seed); pl=[]
    for n,c in P.items():
        seen=set()
        for ri,m in enumerate(RS):
            r=[ap(m,v) for v in c]
            for a in S:
                t=tuple(a[i]-r[0][i] for i in range(3)); q=frozenset(tuple(x[i]+t[i] for i in range(3)) for x in r)
                if q<=S and q not in seen: seen.add(q); pl.append((n,ri,t,q))
    rnd.shuffle(pl); by={v:[p for p in pl if v in p[3]] for v in S}; cnt=[0]
    def go(left,used,acc):
        if not left:return acc
        cnt[0]+=1
        if cnt[0]>limit:return None
        best=None
        for v in left:
            o=[p for p in by[v] if p[0] not in used and p[3]<=left]
            if best is None or len(o)<len(best): best=o
            if not o:return None
        for p in best:
            r=go(left-p[3],used|{p[0]},acc+[p[:3]])
            if r:return r
    return go(S,frozenset(),[])
def layers(*L): # each layer: rows (y from back), z up
    return [(x,-y,z) for z,l in enumerate(L) for y,row in enumerate(l.split('/')) for x,c in enumerate(row) if c=='#']
F={'cube':[(x,y,z) for x in range(3) for y in range(3) for z in range(3)],
 # stairs, tower, arch, chair/sofa, podium, wall
 'stairs':[layers('####/####/####','####/####','####/#...','##../....')],
 'steps':[layers('#####/#####','####./####.','##.../##...','#..../#....')],
 'arch':[layers('##..##/##..##','##..##/##..##','######/#####.')],
 'arch2':[layers('#...#/#...#/#...#','#...#/#...#/#...#','#####/#####/#####')],
 'tower':[layers('###/###/###','.#./###/.#.','.#./###/.#.','.#./##.','.#./.#.','.#./...','.#.')],
 'tower2':[layers('###/###/###','###/###','##./##.','##./##.','##./##.')],
 'pyramid':[layers('.###./#####/#####/#####/.###.','...../..#../.###./..#..','')],
 'sofa':[layers('#####/#####/#####','#####/#...#','##.##')],
 'chair':[layers('###/###/###','###/###/###','###','###','###')],
 'well':[layers('###/#.#/###','###/#.#/###','###/#.#/###'),],
 'cross':[layers('.##./####/####/.##.','.##./####/.##.','.##./..#.','')],
 'ziggurat':[layers('####/####/####/####','.##./.###/.##.','.##./.##.')],
 'zig2':[layers('####/####/####/####','..../.###/.###/..#.','..../.##./.##.')],
 'lshape':[layers('#####/#####/##.../##...','#####/##.../##...','###../#....')],
 'gate':[layers('##.##/##.##','##.##/##.##','#####/#####','#....')]}
out={}
for k,v in F.items():
    v=v[0] if isinstance(v[0],list) else v
    if len(set(v))!=27: print(k,'count',len(set(v))); continue
    for sd in range(3):
        r=solve(v,sd,60000)
        if r: break
    print(k,'ok' if r else 'no'); 
    if r: out[k]=[(n,RS[ri],t) for n,ri,t in r]
json.dump(out,open('fig.json','w'))
