# 用法：python3 tools/up.py batch.json   batch.json = [{"id":..,"text":..}, ...]
# 檢查格式後併入 explain/claude.json（repo 靜態檔，jsDelivr 提供）。之後 commit、push，
# 再把 api/explain.js 與 api/saved.js 的 STATIC 網址換成新 commit 並部署（或設 Vercel 環境變數 STATIC_URL）。
import json,sys
d=json.load(open('questions.json'));Q={f"{q[0]}-{q[1]}-{q[2]}":q for q in d['q']}
items=json.load(open(sys.argv[1]))
bad=[]
for it in items:
  q=Q.get(it['id']);t=it['text'].strip();it['text']=t
  if not q: bad.append((it['id'],'無此題'));continue
  a=q[5];first=t.split('\n')[0]
  ok=('一律給分' in first) if a=='*' else (all(f'({c})' in first for c in a) and all(f'({c})' not in first for c in 'ABCD' if c not in a))
  if not first.startswith('答案：') or not ok: bad.append((it['id'],'答案行不符：'+first+' 應為 '+a))
  if '$' in t or '\\' in t: bad.append((it['id'],'含 LaTeX'))
  if not 120<=len(t)<=1100: bad.append((it['id'],f'長度 {len(t)}'))
  if '記憶口訣' not in t: bad.append((it['id'],'缺記憶口訣'))
if bad:
  for b in bad: print('✗',*b)
  sys.exit(1)
F='explain/claude.json';S=json.load(open(F))
new=[it['id'] for it in items if it['id'] not in S['t']]
for it in items: S['t'][it['id']]=it['text']
k=lambda i:(i[0]=='d',)+tuple((-int(a) if n==0 else int(a)) for n,a in enumerate(i.lstrip('d').split('-')))
S['t']={i:S['t'][i] for i in sorted(S['t'],key=k)}
open(F,'w').write(json.dumps(S,ensure_ascii=False,separators=(',',':')))
print(f"已併入 {len(items)} 題（新增 {len(new)}），共 {len(S['t'])} 題")
