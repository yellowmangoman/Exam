import json,urllib.request as u,re
from concurrent.futures import ThreadPoolExecutor as P
ix=json.load(open('mj/index.json')) if __import__('os').path.exists('mj/index.json') else json.loads(u.urlopen('https://raw.githubusercontent.com/kong0107/mojLawSplitJSON/gh-pages/index.json').read().decode('utf-8-sig'))
N={x['name']:x for x in ix}
want='''民法 民法繼承編施行法 民法物權編施行法 土地法 土地法施行法 土地稅法 土地稅法施行細則 土地稅減免規則 平均地權條例 平均地權條例施行細則 不動產估價技術規則 公寓大廈管理條例 公寓大廈管理條例施行細則 消費者保護法 消費者保護法施行細則 消費爭議調解辦法 公平交易法 公平交易法施行細則 多層次傳銷管理法 不動產經紀業管理條例 不動產經紀業管理條例施行細則 土地徵收條例 土地徵收條例施行細則 都市計畫法 都市計畫法臺灣省施行細則 都市更新條例 土地登記規則 房屋稅條例 契稅條例 信託法 所得稅法 地籍測量實施規則 遺產及贈與稅法 遺產及贈與稅法施行細則 區域計畫法 區域計畫法施行細則 地政士法 地政士法施行細則 非都市土地使用管制規則 稅捐稽徵法 行政執行法 耕地三七五減租條例 農業發展條例 特種貨物及勞務稅條例 工程受益費徵收條例 國家賠償法 納稅者權利保護法 民事訴訟法 強制執行法 信託業法 國土計畫法 不動產估價師法 不動產成交案件實際資訊申報登錄及查詢收費辦法 土地法第三十四條之一執行要點 地價調查估計規則 土地徵收補償市價查估辦法 農地重劃條例 市地重劃實施辦法 都市計畫容積移轉實施辦法 國有財產法 離島建設條例 涉外民事法律適用法 時效取得地上權登記審查要點 繼承登記法令補充規定 區段徵收實施辦法 租賃住宅市場發展及管理條例 行政程序法 印花稅法 財政收支劃分法 都市危險及老舊建築物加速重建條例 建築法 個人資料保護法 鄉鎮市調解條例'''.split()
miss=[w for w in want if w not in N];print('缺',miss)
def g(w):
  d=json.loads(u.urlopen(f"https://raw.githubusercontent.com/kong0107/mojLawSplitJSON/gh-pages/FalVMingLing/{N[w]['PCode']}.json",timeout=60).read().decode('utf-8-sig'))
  a={}
  for x in d['法規內容']:
    if '條號' in x:
      m=re.search(r'第\s*(\d+)(?:-(\d+))?\s*條',x['條號']);a[m[1]+('-'+m[2] if m[2] else '')]=x['條文內容'].replace('\r','').replace('\n',' ')
  return w,{'date':d['最新異動日期'],'a':a}
with P(10) as p: L=dict(p.map(g,[w for w in want if w in N]))
json.dump(L,open('laws.json','w'),ensure_ascii=False)
for w,x in L.items(): print(w,x['date'],len(x['a']),end=' | ')
