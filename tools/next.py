# 用法：python3 next.py N   → 列出下 N 題還沒有存檔的經紀人題目（115→101 年、科目 0→3、題號順序）
import json,sys,os,urllib.request,time
N=int(sys.argv[1]) if len(sys.argv)>1 else 25
d=json.load(open('questions.json'))
sv=set(json.load(urllib.request.urlopen(f"https://realestate-exam.vercel.app/api/saved?x={time.time()}"))['ids'])
f='tools/uploaded.txt'; done=set(open(f).read().split()) if os.path.exists(f) else set()
qs=sorted(d['q'],key=lambda q:(-q[0],q[1],q[2]))
todo=[q for q in qs if f"{q[0]}-{q[1]}-{q[2]}" not in sv and f"{q[0]}-{q[1]}-{q[2]}" not in done]
print(f"# 剩 {len(todo)} 題")
for q in todo[:N]:
  print(f"\n## {q[0]}-{q[1]}-{q[2]}  答案:{q[5]}  [{d['subjects'][q[1]]}]\n{q[3]}")
  for i,o in enumerate(q[4]): print(f"({'ABCD'[i]}) {o}")
