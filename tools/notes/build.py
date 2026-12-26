# 文字講義：r0–r3 經紀人、r4–r7 地政士（.txt 原稿）→ notes/notes.json
# 用法：python3 tools/notes/build.py [laws.json]　給 laws.json（tools/lawcheck/get.py 產生）時一併檢查條號
import json,re,sys
from pathlib import Path
H=Path(__file__).parent;R=H.parent.parent
LES={x['k']:x['t'] for x in json.load(open(R/'voice/lessons.json'))}
EP=json.load(open(R/'ds/podcast.json'))['eps']
CAT=dict(A1='0-0',A2='0-1',A3='0-2 0-3',A4='0-4 0-6',A5='0-5 0-7',A6='0-8 0-9',A7='0-10',A8='0-11 0-12',A9='0-13 0-14 0-15',A10='0-16',A11='0-17',
 B1='1-0 1-11',B2='1-1 1-10',B3='1-2',B4='1-3',B5='1-4',B6='1-5',B7='1-6',B8='1-7 1-9',B9='1-8',
 A12='2-0',A13='2-1 2-2',A14='2-3 2-4',A15='2-5',A16='2-6',A17='2-7',A18='2-12 2-13',A19='2-8',A20='2-9',A21='2-10',A22='2-11',
 B10='3-0',B11='3-1',B12='3-2',B13='3-3 3-4',B14='3-5',B15='3-6',B16='3-7 3-9',B17='3-8',B18='3-8')
# 地政士各章的考題：從 Podcast 講稿的小標題抓年度與題號
sc=(R/'tools/podcast/script.md').read_text();DSQ={}
for si,part in enumerate(re.split(r'\n# ',sc)[1:]):
  for n,ch in enumerate(re.split(r'\n## 第',part)[1:],1):
    ids=[]
    for h in re.findall(r'^### (.*)$',ch,re.M):
      for y,q in re.findall(r'(\d{3}) 年第 (\d) 題',h):
        i=f'd{y}-{si}-{q}'
        if i not in ids:ids.append(i)
    DSQ[f'{si}-{n}']=sorted(ids,key=lambda i:(-int(i[1:4]),i))
out={'v':1,'rea':[],'ds':[]}
for f in range(8):
  s=(H/f'r{f}.txt').read_text().strip();intro,*chs=re.split(r'\n@',s)
  sub={'i':intro.lstrip('%').strip(),'c':[]}
  for c in chs:
    k,b=c.split('\n',1);b=b.strip()
    assert b.startswith('~') and '\n## ' in b and '\n?' in b and '\n*' in b,k
    for l in b.split('\n'):
      if l[0]=='?':assert '||' in l,(k,l)
    if f<4:o={'k':k,'t':LES[k],'cat':CAT[k].split(),'b':b}
    else:
      si,n=map(int,k.split('-'));p=[i for i,e in enumerate(EP) if e[0]==si and e[1]==n][0]
      o={'k':k,'t':EP[p][2],'pod':p,'q':DSQ[k],'b':b}
    sub['c'].append(o)
    rows=[l for l in b.split('\n') if l[0]=='|']
  out['rea' if f<4 else 'ds'].append(sub)
(R/'notes').mkdir(exist_ok=True)
(R/'notes/notes.json').write_text(json.dumps(out,ensure_ascii=False,separators=(',',':')))
al=[c for e in('rea','ds') for s in out[e] for c in s['c']]
print(len(al),'章',sum(len(c['b']) for c in al),'字',{e:[len(s['c']) for s in out[e]] for e in('rea','ds')},'地政士題數',sum(len(c.get('q',[])) for c in al),len({q for c in al for q in c.get('q',[])}))
if len(sys.argv)>1:
  L=json.load(open(sys.argv[1]))
  for f in range(8):
    for c in out['rea' if f<4 else 'ds'][f%4]['c']:
      for m in re.finditer(r'([一-龥]{2,14}?(?:法|條例|規則))?第 (\d+) 條(?:之 (\d+))?',c['b']):
        n=m[2]+('-'+m[3] if m[3] else '');nm=next((w for w in sorted(L,key=len,reverse=True) if m[1] and m[1].endswith(w)),None)
        if nm and n not in L[nm]['a']:print('查無',c['k'],nm,n)
