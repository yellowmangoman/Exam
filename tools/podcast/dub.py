import subprocess,re,os,hashlib,time
from gtts import gTTS
SR=24000
C='/home/claude/pod/cache';os.makedirs(C,exist_ok=True)
def norm(t):
  t=re.sub(r'(?<=\d),(?=\d{3})','',t)
  t=re.sub(r'(\d+)/(\d+)',r'\2分之\1',t).replace('÷','除以').replace('＋','加').replace('＝','等於').replace('vs','和')
  return t
def pcm(who,t):
  t=norm(t);h=hashlib.md5(t.encode()).hexdigest();f=f'{C}/{h}.mp3'
  if not os.path.exists(f):
    for k in range(5):
      try: gTTS(t,lang='zh-TW').save(f+'.t');os.rename(f+'.t',f);break
      except Exception as e: print('retry',e);time.sleep(5*(k+1))
  af='atempo=1.15' if who=='小安' else f'asetrate={SR}*0.80,aresample={SR},atempo=1.35'
  return subprocess.run(['ffmpeg','-v','error','-i',f,'-af',af,'-ar',str(SR),'-ac','1','-f','s16le','-'],capture_output=True,check=True).stdout
def sil(s): return b'\0\0'*int(s*SR)
def lines(L):
  o=[]
  for l in L:
    w,t=re.match(r'(小安|陳老師)：\s*(.*)',l).groups();o.append(pcm(w,t))
  return sil(.35).join(o)
def item(title,L): return pcm('小安',title)+sil(.9)+lines(L)
