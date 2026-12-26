# 比對「法規第 X 條」後面敘述裡的數字（年月日、倍數、百分比、金額）是否出現在現行條文。用法：python3 chknum.py laws.json claude.json notes目錄
import json,re,sys
L=json.load(open(sys.argv[1]));NM=sorted(L,key=len,reverse=True)
D={c:i for i,c in enumerate('零一二三四五六七八九')};D['兩']=2;D['〇']=0
def cn(s):
  if s.isdigit():return int(s)
  t=0;sec=0;n=0
  for c in s:
    if c in D:n=D[c]
    elif c in '十百千':sec+=(n or 1)*{'十':10,'百':100,'千':1000}[c];n=0
    elif c=='萬':t+=(sec+n)*10000;sec=n=0
    elif c=='億':t=(t+sec+n)*10**8;sec=n=0
  return t+sec+n
C='[零〇一二三四五六七八九十百千兩]'
def nums(t):
  t=t.replace(',','').replace('，000','000')
  t=re.sub(r'(\d+) ?萬',lambda m:str(int(m[1])*10000),t);t=re.sub(r'(\d+) ?億',lambda m:str(int(m[1])*10**8),t)
  o=set()
  for m in re.finditer(r'(\d+|'+C+r'[零〇一二三四五六七八九十百千兩萬億]*) ?(個?年|個?月|日|天|倍|公尺|公畝|元|人|期|次)',t):
    v=cn(m[1]);u=m[2].replace('個','').replace('天','日');o.add((v,u))
  for m in re.finditer(r'(\d+(?:\.\d+)?) ?%',t):o.add((float(m[1]),'%'))
  for m in re.finditer(r'百分之('+C+r'+)(?:點('+C+'+))?',t):o.add((cn(m[1])+(cn(m[2])/10 if m[2] else 0),'%'))
  return o
def run(k,t,default=None):
  cur=default;ms=[]
  for m in re.finditer(r'('+'|'.join(NM)+r')?》?」?\s?第 ?(\d+) ?條(?: ?之 ?(\d+)| ?-(\d+))?',t):
    if m[1]:cur=m[1]
    ms.append((m,cur))
  for i,(m,law) in enumerate(ms):
    if not law:continue
    a=m[2]+('-'+(m[3] or m[4]) if (m[3] or m[4]) else '');x=L[law]['a'].get(a)
    if not x:continue
    seg=t[m.end():ms[i+1][0].start() if i+1<len(ms) else len(t)];seg=re.split(r'\n\n|\n\*\*選項|記憶口訣|。\n',seg)[0][:260]
    seg=re.sub(r'民國 ?\d+ ?年( ?\d+ ?月)?( ?\d+ ?日)?|\d{2,3} ?年(?= ?\d+ ?月| ?第| ?修)','',seg)
    have=nums(x);bad=[n for n in nums(seg) if n not in have and n[0]>1]
    if bad:print(k,law,a,bad,'｜',seg.replace('\n',' ')[:170])
if __name__=='__main__':
  for k,v in json.load(open(sys.argv[2]))['t'].items():run(k,v)
