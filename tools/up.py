# 用法：python3 up.py batch.json   batch.json = [{"id":..,"text":..}, ...]
import json,sys,urllib.request
d=json.load(open('questions.json'));Q={f"{q[0]}-{q[1]}-{q[2]}":q for q in d['q']}
items=json.load(open(sys.argv[1]));key=__import__('os').environ['ADMIN_KEY']
bad=[]
for it in items:
  q=Q.get(it['id']);t=it['text'].strip();it['text']=t;it['model']='claude-opus-5-5'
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
req=urllib.request.Request("https://realestate-exam.vercel.app/api/upload",data=json.dumps({"items":items},ensure_ascii=False).encode(),headers={"Content-Type":"application/json","x-admin-key":key},method="POST")
r=json.load(urllib.request.urlopen(req,timeout=120))['results']
okids=[x['id'] for x in r if x['ok']]
open('tools/uploaded.txt','a').write(''.join(i+'\n' for i in okids))
print(f"上傳成功 {len(okids)}/{len(items)}");[print('✗',x) for x in r if not x['ok']]
