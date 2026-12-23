import json,sys,re
d=json.load(open('/home/claude/exam/questions.json'));Q={f"{q[0]}-{q[1]}-{q[2]}":q for q in d['q']}
out=[];warn=[]
for f in sys.argv[1:]:
  for b in re.split(r'^@',open(f).read(),flags=re.M)[1:]:
    ls=[x.rstrip() for x in b.strip().split('\n')];i=ls[0].strip();q=Q[i];a=q[5]
    head,law,opt,mem=[],[],[],''
    for l in ls[1:]:
      if not l: continue
      k=l[:2]
      if k=='L ': law.append('• '+l[2:])
      elif k=='M ': mem=l[2:]
      elif k[0] in 'ABCD' and k[1]==' ': opt.append((k[0],l[2:]))
      else: head.append(l)
    if ''.join(o for o,_ in opt)!='ABCD': warn.append((i,'選項',[o for o,_ in opt]))
    if not(law and mem and head): warn.append((i,'缺段'))
    # 一致性：正解與其他選項的對錯字頭不可相同
    if a!='*' and len(opt)==4:
      st={o:t[:2] for o,t in opt}
      if any(st[o]==st[c] for c in a for o in st if o not in a): warn.append((i,'對錯不一致',st,a))
    first='答案：本題一律給分' if a=='*' else '答案：'+'、'.join(f'({c})' for c in a)
    out.append({'id':i,'text':first+'\n'+'\n'.join(head)+'\n\n**相關法條**\n'+'\n'.join(law)+'\n\n**選項解析**\n'+'\n'.join(f'• ({o}) {t}' for o,t in opt)+'\n\n記憶口訣：'+mem})
json.dump(out,open('batch.json','w'),ensure_ascii=False)
print(len(out),'題；字數',min(len(x['text']) for x in out),'-',max(len(x['text']) for x in out));[print('!',*w) for w in warn]
