import json,re,sys
from edits import *
D=json.load(open('../paras.json'));N=json.load(open('../new.json'))
# 先把上一輪已重配的內容套進來（以 new.json 為準）
sc=json.load(open('/home/claude/ds/script.json'))
U={}
def key(l): return re.sub(r'\s','',l)
P={}
for n in D:
  P[n]=[];ep=None;it=None
  for a,h,t in D[n]:
    t=t.replace('抗辩','抗辯').replace('題目的','題目的').replace('題目','題目').replace('舊题目','舊題目').replace('以悲於','以背於')
    if h==2: ep=t;it=dict(ep=t,title=None,l=[]);P[n].append(it)
    elif h==3: it=dict(ep=ep,title=t,l=[]);P[n].append(it)
    elif it is not None and re.match('(小安|陳老師)：',t): it['l'].append(re.sub('： +','：',t))
t2id={}
for i,v in sc.items(): t2id.setdefault((int(i.split('-')[1]),v[0][2:].strip()),i)
nm=['civil','land','reg','tax'];used=set()
for n in P:
  for it in P[n]:
    if it['title']:
      i=t2id.get((nm.index(n),it['title'].strip()));it['id']=i
      if i in N: it['l']=[re.sub('： +','：',x) for x in N[i][1:]];it['pre']=1;used.add(i)
for it in P['civil']:
  if it['ep'].startswith('第 1 集') and it['title'] and '重點' in it['title']: it['l']=[re.sub('： +','：',x) for x in N['c1-end']];it['pre']=1
for it in P['tax']:
  if it['ep'].startswith('第 6 集') and not it['title']: it['l']=[re.sub('： +','：',x) for x in N['t6-in']];it['pre']=1
assert used==set(N)-{'c1-end','t6-in'},set(N)-used
# d110-3-4 補修法註明
G=[]
def sub(n,a,b):
  hint=None
  if '@' in a: a,hint=a.split('@')
  hits=[(it,k) for it in P[n] for k,l in enumerate(it['l']) if a in l and (not hint or hint in (it['title'] or ''))]
  if len(hits)!=1: print('命中',len(hits),n,a[:40],hint);G.append(a);return
  it,k=hits[0];it['l'][k]=it['l'][k].replace(a,b).replace('：：','：');it['chg']=1
for x in E: sub(*x)
sub('tax','不是用受贈時的公告現值計算。','不是用受贈時的公告現值計算。修法提醒：這是財政部民國 115 年 4 月修正房地合一申報作業要點後明定的。')
for n in P:
  for it in P[n]:
    it['l']=[l for l in it['l'] if re.sub('^(小安|陳老師)：','',l).strip()]
    for l in it['l']:
      if '網站' in l or '擬答' in l: print('殘留',n,it['title'],l[:200])
json.dump(P,open('final.json','w'),ensure_ascii=False,indent=1)
for n in P: print(n,'改',[ (it['ep'][:5],(it['title'] or '開場')[:12]) for it in P[n] if it.get('chg')])
