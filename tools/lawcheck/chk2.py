import json,re
exec(open('chk.py').read().split("rows=[];nx=[]")[0])
BI={l:{a:bi(x) for a,x in L[l]['a'].items()} for l in L}
S=re.compile('(?P<n>'+'|'.join(names)+r'|同法|同條例|同規則|同細則|該條例|該法|本條例|本法)?(?P<x>（[^）]{0,30}）)?第\s*(?P<a>\d+)\s*條(?:之\s*(?P<b>\d+))?')
out=[];ne=[]
for i,x in t.items():
  last=None;prev=None
  for ln in x.split('\n'):
    ms=list(S.finditer(ln))
    for k,m in enumerate(ms):
      n=m['n']
      if n in L: 
        if last!=n: prev=last
        last=n
      law=last
      if not law: continue
      art=m['a']+('-'+m['b'] if m['b'] else '')
      imp=n not in L
      end=ms[k+1].start() if k+1<len(ms) else len(ln)
      seg=ln[m.start():end]; txt=seg[len(m[0]):]
      old=bool(re.search('舊|考試時|修正前|當時',ln[:m.end()+10]))
      if art not in L[law]['a']:
        if imp or 1: ne.append((i,law,art,seg[:80],old));continue
      b=bi(txt)
      if len(b)<8: continue
      s=len(b&BI[law][art])/len(b)
      cand=[(len(b&v)/len(b),l,a) for l in ([law] if s>.45 else L) for a,v in BI[l].items()]
      bs=max(cand)
      nn=nums(txt)-nums(L[law]['a'][art])
      if bs[0]>max(.6,s+.12) or (imp and nn and '：' in seg): out.append((i,law,art,round(s,2),bs[1],bs[2],round(bs[0],2),old,imp,sorted(nn,key=str),txt[:110]))
print(len(ne));[print(x) for x in ne]
print('---',len(out));[print(x) for x in out]
