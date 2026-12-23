exec(open('chk2.py').read().split("out=[];ne=[]")[0])
P=re.compile(r'（([^（）]*第\s*\d+\s*條[^（）]*)）')
o=[]
for i,x in t.items():
  last=None
  for ln in x.split('\n'):
    pos=0
    for m in P.finditer(ln):
      for q in C.finditer(ln[:m.end()]): last=q['n']
      if not last: continue
      inn=m[1]; law=last
      arts=[a+('-'+b if b else '') for a,b in M.findall(inn)]
      pre=re.split(r'[。；]',P.sub('',ln[:m.start()]))[-1]
      b=bi(pre)
      if len(b)<8: continue
      act=set().union(*[BI[law].get(a,set()) for a in arts])
      s=len(b&act)/len(b)
      c=max((len(b&v)/len(b),l,a) for l in L for a,v in BI[l].items())
      n=nums(pre)-nums(' '.join(L[law]['a'].get(a,'') for a in arts))
      if any(a not in L[law]['a'] for a in arts) or c[0]>max(.55,s+.3) or (n and s>.3): o.append((i,law,arts,round(s,2),c[1:],round(c[0],2),sorted(n,key=str),pre[-90:]))
print(len(o));[print(z) for z in o]
