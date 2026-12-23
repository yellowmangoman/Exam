import json,re,sys,collections
L=json.load(open('laws.json'));t=json.load(open('/home/claude/exam/explain/claude.json'))['t']
names=sorted(L,key=len,reverse=True)
D={c:i for i,c in enumerate('〇一二三四五六七八九')};D['零']=0;D['兩']=2
def cn(s):
  if re.fullmatch(r'[〇零一二三四五六七八九]+',s): return int(''.join(str(D[c]) for c in s)) if len(s)>1 else D[s]
  tot=0;sec=0;n=0
  for c in s:
    if c in D:n=D[c]
    elif c in '十百千': sec+=(n or 1)*{'十':10,'百':100,'千':1000}[c];n=0
    elif c=='萬': tot+=(sec+n or 1)*10000;sec=n=0
    elif c=='億': tot+=(sec+n)*10**8;sec=n=0
  return tot+sec+n
def nums(s,arts=True):
  s=s.replace(',','').replace('，000','000')
  s=re.sub(r'第\s*[\d一二三四五六七八九十百]+(?:-\d+)?\s*(?:條|項|款|目|順序|類|次|人|期|編|章|點|屆)(?:之\s*[\d一二三四五六七八九十]+)?(?:第\s*[\d一二三四五六七八九十]+\s*項)?','',s)
  s=re.sub(r'(前|各|左列|下列)[一二三四五六]?[項款條]','',s)
  o=set()
  for a,b in re.findall(r'([百千]分之|[%％])([零〇一二三四五六七八九十百]+(?:點[零一二三四五六七八九]+)?|\d+(?:\.\d+)?)',s): 
    v=b; v=float(v) if v[0].isdigit() else (float(cn(v.split('點')[0]))+(float('0.'+''.join(str(D[c]) for c in v.split('點')[1])) if '點' in v else 0)); o.add(('%',v if a!='千分之' else v/10))
  for a in re.findall(r'(\d+(?:\.\d+)?)\s*[%％]',s): o.add(('%',float(a)))
  for a in re.findall(r'(\d+(?:\.\d+)?)\s*‰',s): o.add(('%',float(a)/10))
  for a,b in re.findall(r'(?<![百千])([二三四五六七八九十])分之([一二三四五六七八九])',s): o.add(('/',cn(b)/cn(a)))
  for a,b in re.findall(r'(\d)\s*[/／]\s*(\d+)',s): o.add(('/',int(a)/int(b)))
  for a,w,un in re.findall(r'([\d.]+|[零〇一二三四五六七八九十百千兩]+)\s*([萬億]?)(?:[零一二三四五六七八九十百千]*)\s*(?:個)?(年|月|日|元|倍|公畝|公尺|平方公尺|小時|人|歲|親等|期|次|成|週)',s):
    v=float(a) if a[0].isdigit() else cn(a)
    v*= {'':1,'萬':10**4,'億':10**8}[w]; o.add((un if un not in('公尺',) else 'm',v))
  return o
def bi(s): s=re.sub(r'[^一-龥]','',s);return {s[i:i+2] for i in range(len(s)-1)}
C=re.compile('(?P<p>舊|修正前|考試時|現行)?(?P<n>'+'|'.join(names)+r')(?P<x>（[^）]*）|\([^)]*\))?第\s*(?P<a>\d+)\s*條(?:之\s*(?P<b>\d+))?')
M=re.compile(r'第\s*(\d+)\s*條(?:之\s*(\d+))?')
rows=[];nx=[]
for i,x in t.items():
  for ln in x.split('\n'):
    ms=list(C.finditer(ln))
    if not ms: 
      continue
    for k,m in enumerate(ms):
      end=ms[k+1].start() if k+1<len(ms) else len(ln)
      seg=ln[m.start():end]
      arts=[m['a']+('-'+m['b'] if m['b'] else '')]
      for q in M.finditer(seg[len(m[0]):]):
        arts.append(q[1]+('-'+q[2] if q[2] else ''))
      law=m['n']; A=L[law]['a']
      if arts[0] not in A: nx.append((i,law,arts[0],seg[:90]));continue
      act=' '.join(A.get(a,'') for a in arts)
      txt=seg.split('：',1)[1] if '：' in seg else seg[len(m[0]):]
      if len(re.sub(r'[^一-龥]','',txt))<8: continue
      n=nums(txt)-nums(act); b=bi(txt); sc=len(b&bi(act))/max(1,len(b))
      rows.append(dict(i=i,law=law,arts=arts,txt=seg,score=round(sc,2),bad=sorted(n,key=str),old=bool(re.search('舊|考試時|修正前|當時',ln[:m.end()+8]))))
json.dump(rows,open('rows.json','w'),ensure_ascii=False)
print(len(rows),'條引文；不存在條號',len(nx))
for r in nx: print(r)
low=[r for r in rows if r['score']<.5]; nb=[r for r in rows if r['bad']]
print('低相似',len(low),'數字不符',len(nb),'聯集',len({id(r) for r in low+nb}))
print(collections.Counter(int(r['score']*10) for r in rows))
