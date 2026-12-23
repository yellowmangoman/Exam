import sys,json,re,glob,os,subprocess,numpy as np
sys.path.insert(0,'..')
import dub;from dub import *
from concurrent.futures import ThreadPoolExecutor
P=json.load(open('final.json'));os.makedirs('out',exist_ok=True)
R=json.load(open('marks.json')) if os.path.exists('marks.json') else {}
def body(it):
  o=lines(it['l'])
  return (pcm('小安',it['title'])+sil(.9)+o) if it['title'] else o
def warm(ls):
  def f(l):
    w,t=re.match('(小安|陳老師)：(.*)',l).groups();pcm(w,t)
  with ThreadPoolExecutor(4) as p: list(p.map(f,ls))
def dec(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','s16le','-ac','1','-ar',str(SR),'-'],capture_output=True,check=True).stdout,np.int16)
def longsil(a):
  # 靜音段 (起,迄)
  w=240;n=len(a)//w;e=np.abs(a[:n*w].reshape(n,w).astype(int)).max(1)<180
  d=np.diff(np.r_[0,e.astype(int),0]);s=np.where(d==1)[0];t=np.where(d==-1)[0]
  return [(x*w,y*w) for x,y in zip(s,t) if (y-x)*w>.8*SR]
def trim(b):
  nz=np.where(np.abs(b)>250)[0];return b[max(0,nz[0]-480):nz[-1]+720]
def find(a,t,lo,hi):
  b=np.frombuffer(pcm('小安',t),np.int16).astype(float);b=trim(b);g=a[lo:hi].astype(float)
  n=1<<int(np.ceil(np.log2(len(g)+len(b))));c=np.fft.irfft(np.fft.rfft(g,n)*np.conj(np.fft.rfft(b,n)),n)[:len(g)-len(b)]
  k=int(np.abs(c).argmax());return lo+k,c[k]/np.sqrt((g[k:k+len(b)]**2).sum()*(b**2).sum())
hq={}
for d,k in [('1-','civil'),('2-','land'),('3-','reg'),('4-','tax')]:
  for f in glob.glob(f'../hq/{d}*/*.mp3'): hq[f'{k}-0'+re.search(r'第(\d)集',f)[1]]=f
only=sys.argv[1:]
for n in P:
  eps=[]
  for it in P[n]:
    if not it['l']: continue
    if not eps or eps[-1][0]!=it['ep']: eps.append((it['ep'],[]))
    eps[-1][1].append(it)
  for ep,its in eps:
    m=re.match(r'第 (\d) 集',ep)
    if not m: continue
    e=f'{n}-0{m[1]}'
    if only and not any(e.startswith(o) for o in only): continue
    ch=[it for it in its if it.get('chg') or it.get('pre')]
    if not ch or e in R and os.path.exists(f'out/{e}.mp3') and not only: continue
    a=dec(hq[e]);S=longsil(a);marks=[];Q=[];tot=0
    full=n=='civil'
    warm([l for it in (its if full else ch) for l in it['l']]+['小安：'+it['title'] for it in its if it['title']])
    def add(b,k=None):
      global tot
      if k: marks.append((k,round(tot/SR,2),round((tot+len(b))/SR,2)))
      Q.append(b);tot+=len(b)
    if full:
      z=[s for s in S if s[0]>SR][0];add(a[:z[1]-480])
      for j,it in enumerate(its):
        if j: add(np.zeros(int(1.3*SR),np.int16))
        add(trim(np.frombuffer(body(it),np.int16)),(it['title'] or '開場') if it.get('chg') or it.get('pre') else None)
      add(np.zeros(int(.6*SR),np.int16))
    else:
      # 每段起點：標題前的長停頓
      st=[];
      heads=[s for s in S if s[0]>SR]
      open_=heads[0]
      cand=[i for i,s in enumerate(S) if s[0]>open_[1]]
      pos=open_[1]
      T=[it for it in its if it['title']]
      # 標題特徵：短語音(3-11秒)前後都有長停頓，用相關值挑選
      SS=[S[i] for i in cand];sc=[]
      for it in T:
        tl=len(trim(np.frombuffer(pcm('小安',it['title']),np.int16)));r=[]
        for s in SS:
          if s[1]-s[0]<1.2*SR: r.append(-9);continue
          c=find(a,it['title'],s[1]-int(.3*SR),min(len(a),s[1]+tl+int(.6*SR)))[1]
          gap=min(abs(q[0]-(s[1]+tl)) for q in S)/SR
          r.append(max(c,0)+max(0,1-gap*2))
        sc.append(r)
      n_,m_=len(T),len(SS);B=np.full((n_+1,m_+1),-1e9);B[0]=0;K={}
      for x in range(1,n_+1):
        for y in range(1,m_+1):
          t=B[x-1][y-1]+sc[x-1][y-1]
          B[x][y]=max(B[x][y-1],t);K[x,y]=t>=B[x][y-1]
      x,y=n_,m_;st=[]
      while x:
        if K[x,y]: st.insert(0,(T[x-1],SS[y-1],sc[x-1][y-1]));x-=1
        y-=1
      ok=min(x[2] for x in st)>.5 and all(st[i][1][0]<st[i+1][1][0] for i in range(len(st)-1))
      print(e,'定位',[(x[0]['title'][:9],float(round(x[1][0]/SR,1)),float(round(x[2],2))) for x in st],ok)
      assert ok,e
      idx={id(x[0]):i for i,x in enumerate(st)};p0=0
      for it in ch:
        if it['title']:
          i=idx[id(it)];z0=st[i][1];z1=st[i+1][1] if i+1<len(st) else None
        else: z0=open_;z1=st[0][1]
        add(a[p0:z0[1]-480]);add(trim(np.frombuffer(body(it),np.int16)),it['title'] or '開場')
        if z1 is None: add(np.zeros(int(.6*SR),np.int16));p0=len(a)
        else: p0=z1[0]
      add(a[p0:])
    w=np.concatenate(Q)
    subprocess.run(['ffmpeg','-y','-v','error','-f','s16le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','40k','-write_xing','1',f'out/{e}.mp3'],input=w.tobytes(),check=True)
    R[e]=dict(dur=len(w)/SR,old=len(a)/SR,marks=marks);json.dump(R,open('marks.json','w'),ensure_ascii=False)
    print(e,round(len(a)/SR),'->',round(len(w)/SR),len(marks),flush=True)
print('DONE')
