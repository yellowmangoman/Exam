# 用法：python3 tools/next.py N   → 列出下 N 題還沒有解析的經紀人題目（115→101 年、科目 0→3、題號順序）
# 已有解析＝repo 的 explain/claude.json ＋ /api/saved（Blob 裡的 Gemini 存檔）
import json,sys,urllib.request,time
N=int(sys.argv[1]) if len(sys.argv)>1 else 25
d=json.load(open('questions.json'))
sv=set(json.load(open('explain/claude.json'))['t'])
try: sv|=set(json.load(urllib.request.urlopen(f"https://realestate-exam.vercel.app/api/saved?x={time.time()}",timeout=30))['ids'])
except Exception as e: print('# （/api/saved 讀取失敗，只看靜態檔）',e)
qs=sorted(d['q'],key=lambda q:(-q[0],q[1],q[2]))
todo=[q for q in qs if f"{q[0]}-{q[1]}-{q[2]}" not in sv]
print(f"# 剩 {len(todo)} 題")
for q in todo[:N]:
  print(f"\n## {q[0]}-{q[1]}-{q[2]}  答案:{q[5]}  [{d['subjects'][q[1]]}]\n{q[3]}")
  for i,o in enumerate(q[4]): print(f"({'ABCD'[i]}) {o}")
