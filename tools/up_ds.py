# 用法：python3 tools/up_ds.py 檔案...   地政士申論題擬答，併入 explain/claude.json
# 檔案格式：每題以「### d年-科目-題號」開頭，下面是擬答（簡單 Markdown，不用表格、LaTeX、# 標題）。
import json,re,sys
Q={f"d{q[0]}-{q[1]}-{q[2]}":q for q in json.load(open('ds/questions.json'))['q']}
new={};bad=[]
for f in sys.argv[1:]:
  for part in re.split(r'(?m)^### (?=d\d)',open(f).read())[1:]:
    i,t=part.split('\n',1);i=i.strip();t=t.strip()
    if i not in Q: bad.append((i,'無此題'))
    if i in new: bad.append((i,'重複'))
    if not t.startswith('**答題架構：**'): bad.append((i,'缺答題架構'))
    if '**得分關鍵：**' not in t.split('\n')[-1]: bad.append((i,'最後一行不是得分關鍵'))
    if '$' in t or '\\' in t or re.search(r'(?m)^(#|\|)',t): bad.append((i,'含 LaTeX、標題或表格'))
    if t.count('**')%2: bad.append((i,'粗體符號不成對'))
    if not 350<=len(t)<=1600: bad.append((i,f'長度 {len(t)}'))
    new[i]=t
if bad:
  for b in bad: print('✗',*b)
  sys.exit(1)
F='explain/claude.json';S=json.load(open(F));S['t'].update(new)
def k(i):
  a,b,c=i.lstrip('d').split('-');return (i[0]=='d',-int(a),int(b),int(c))
S['t']={i:S['t'][i] for i in sorted(S['t'],key=k)}
open(F,'w').write(json.dumps(S,ensure_ascii=False,separators=(',',':')))
d=[i for i in S['t'] if i[0]=='d']
L=[len(t) for t in new.values()]
print(f"併入 {len(new)} 題（{min(L)}–{max(L)} 字）；地政士 {len(d)}/{len(Q)}，各科 {[sum(i.split('-')[1]==str(n) for i in d) for n in range(4)]}；經紀人 {len(S['t'])-len(d)}")
