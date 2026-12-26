"use strict";
// 解析內容改版時把 AIVER 換新，清掉使用者瀏覽器裡的舊解析快取（不影響進度、筆記、作答）
const AIVER="20261226d";
try{if(localStorage.getItem("rea_aiver")!==AIVER){localStorage.removeItem("rea_ai");localStorage.removeItem("rea_dsai");localStorage.setItem("rea_aiver",AIVER)}}catch(e){}
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const IC={
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z"/></svg>',
 clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9.5 2.5h5"/></svg>',
 chev:'<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
 folder:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 6.5A2.5 2.5 0 0 1 5.5 4h4l2 2h7A2.5 2.5 0 0 1 21 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z"/><path d="M3 9h18" stroke="#fff" stroke-width="1.6" opacity=".55"/></svg>',
 image:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><rect x="6" y="3" width="15" height="13" rx="2.5"/><path d="M3 7v11a3 3 0 0 0 3 3h11"/><circle cx="11" cy="7.5" r="1.6" fill="currentColor"/><path d="M6.5 15l4.5-4 3 2.5 2.5-2 4 3.5"/></svg>',
 warn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5 2.5 20h19zM12 10v4.5M12 17.4v.1"/></svg>',
 book:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M2 5.5C4.8 4 8.2 4 11 5.6V20c-2.8-1.5-6.2-1.5-9 0zM22 5.5C19.2 4 15.8 4 13 5.6V20c2.8-1.5 6.2-1.5 9 0z"/></svg>',
 shuffle:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h3.5c4 0 6 10 10 10H21M3 17h3.5c1.6 0 2.8-1.6 3.8-3.5M14 10c1-1.7 1.8-3 3.5-3H21M18 4l3 3-3 3M18 14l3 3-3 3"/></svg>',
 bm:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M6.5 3h11a1 1 0 0 1 1 1v17l-6.5-4.5L5.5 21V4a1 1 0 0 1 1-1z"/></svg>',
 redo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4v4h4"/><path d="M12 8.5V12l2 2"/></svg>',
 note:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6"/><path d="M17.5 3.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4z"/></svg>',
 back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
 left:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
 right:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
 down:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
 spark:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l1.9 5.6a3 3 0 0 0 1.9 1.9l5.7 2-5.7 2a3 3 0 0 0-1.9 1.9L12 21.5l-1.9-5.6a3 3 0 0 0-1.9-1.9L2.5 12l5.7-2a3 3 0 0 0 1.9-1.9z"/><path d="M19 2l.7 2 2 .7-2 .7L19 7.5l-.7-2-2-.7 2-.7z"/></svg>',
 eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
 doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>',
 search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>'
};
const BASE="https://cdn.jsdelivr.net/gh/yellowmangoman/exam@b1271091be8814447c020d23dc3e0b0b30891ebe/";
const ME=((document.currentScript&&document.currentScript.src)||"").replace(/[^/]*$/,"");
let DB,SUBJ,PDF,QS=[],BYID={},TAG=null;
const SHORT=["民法概要","不動產估價概要","土地法與稅法","經紀相關法規"];
const SICON=["c-blue","c-teal","c-pur","c-org"];
const KEY="rea_v1";
let S=load();
function load(){try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.v===1)return fill(s)}catch(e){}return fill({v:1})}
function fill(s){return Object.assign({exam:"rea",dsSubj:0,dsAns:{},dsBm:{},dsAI:{},subj:0,fs:20,autoNext:false,recite:false,pos:{},hist:{},wrong:{},bm:{},notes:{},exams:[],sess:{},ai:{}},s)}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){toast("瀏覽器不允許儲存進度")}}
function toast(t){const e=$("#toast");e.textContent=t;e.classList.add("show");clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove("show"),1800)}
function qid(q){return q[0]+"-"+q[1]+"-"+q[2]}
function isRight(q,c){const a=q[5];return a==="*"||a.includes("ABCD"[c])}
function ansText(q){const a=q[5];if(a==="*")return"本題一律給分";return a.split("").map(x=>"ABCD".indexOf(x)+1).join(" 或 ")}
function catOf(q){return TAG?TAG.t[qid(q)]:undefined}
function catName(q){const c=catOf(q);return c==null?"":TAG.cats[q[1]][c]}
function catStats(si){
  if(!TAG)return[];const ys=years(),recent=ys.slice(0,5),out=[];
  (si<0?[0,1,2,3]:[si]).forEach(s=>TAG.cats[s].forEach((name,c)=>{
    const qs=QS.filter(q=>q[1]===s&&TAG.t[qid(q)]===c);if(!qs.length)return;
    let done=0,ok=0;qs.forEach(q=>{const h=S.hist[qid(q)];if(h){done++;if(h.ok)ok++}});
    const yset=new Set(qs.map(q=>q[0]));
    out.push({s,c,name,full:TAG.full[s][c],n:qs.length,share:qs.length/subjQs(s).length,yrs:yset.size,recent:qs.filter(q=>recent.includes(q[0])).length,done,ok,ids:qs.map(qid)});
  }));
  return out.sort((a,b)=>b.n-a.n);
}
function catStart(st){start({key:"cat-"+st.s+"-"+st.c,title:st.name,ids:st.ids})}
function subjQs(si){return si<0?QS:QS.filter(q=>q[1]===si)}
function years(){return [...new Set(QS.map(q=>q[0]))].sort((a,b)=>b-a)}
function fmt(n){return n.toLocaleString("en-US")}
function applyFs(){document.documentElement.style.setProperty("--fs",S.fs+"px")}

Promise.all([fetch(BASE+"questions.json").then(r=>r.json()),fetch(ME+"tags.json").then(r=>r.json()).catch(()=>null)]).then(([d,t])=>{
  TAG=t;DB=d;SUBJ=d.subjects;PDF=d.pdf;
  QS=d.q;QS.forEach(q=>BYID[qid(q)]=q);
  $("#loading").remove();$("#tabbar").classList.remove("hide");
  applyFs();route();
}).catch(()=>{$("#loading").textContent="題庫載入失敗，請檢查網路後重新整理。"});

/* ---------- 頁籤 ---------- */
let tab="home";
document.querySelectorAll("#tabbar button").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;location.hash="";route()});
window.addEventListener("hashchange",route);
function route(){
  if(location.hash.startsWith("#q")&&cur){if(!cur.resultView)showQuiz();return}
  if(location.hash.startsWith("#q")&&!cur){history.replaceState(null,"",location.pathname)}
  stopTimer();
  $("#quiz").classList.add("hide");
  const nt=/^#n(-|$)/.test(location.hash);
  $("#notes").classList.toggle("hide",!nt);
  if(nt){cur=null;["home","stats","me","voice"].forEach(t=>$("#"+t).classList.add("hide"));$("#tabbar").classList.add("hide");Notes.show(decodeURIComponent(location.hash.slice(3)));podUI(true);return}
  const vo=location.hash==="#v";
  $("#voice").classList.toggle("hide",!vo);$("#tabbar").classList.toggle("hide",vo);
  if(vo){cur=null;["home","stats","me"].forEach(t=>$("#"+t).classList.add("hide"));Voice.show();window.scrollTo(0,0);return}
  ["home","stats","me"].forEach(t=>$("#"+t).classList.toggle("hide",t!==tab));
  document.querySelectorAll("#tabbar button").forEach(b=>b.classList.toggle("on",b.dataset.tab===tab));
  ({home:renderHome,stats:renderStats,me:renderMe})[tab]();
  window.scrollTo(0,0);
}

/* ---------- 學習首頁 ---------- */
function subjStat(si){
  const qs=subjQs(si);let done=0,ok=0;
  qs.forEach(q=>{const h=S.hist[qid(q)];if(h){done++;if(h.ok)ok++}});
  return{n:qs.length,done,ok};
}
function renderHome(){
  if(S.exam==="ds")return dsHome();
  const si=S.subj,qs=subjQs(si),key="seq-"+si,p=Math.min(S.pos[key]||0,qs.length-1);
  const nb=Object.keys(S.bm).filter(id=>BYID[id]&&(si<0||BYID[id][1]===si)).length;
  const nw=Object.keys(S.wrong).filter(id=>BYID[id]&&(si<0||BYID[id][1]===si)).length;
  const nn=Object.keys(S.notes).filter(id=>BYID[id]&&(si<0||BYID[id][1]===si)).length;
  const na=aiAll(si).length,nar=aiArcIds(si).length;const ni=qs.filter(q=>q[6]).length;const ys=years();
  const title=si<0?"全部科目":SUBJ[si];
  $("#home").innerHTML=`${examSeg()}
  <div class="notice"><span class="tag">公告</span><span class="txt">收錄 ${ys[ys.length-1]}–${ys[0]} 年考選部試題 ${fmt(QS.length)} 題${SAVED.size?`・${si<0?"":"本科"}已有 AI 解析 ${qs.filter(q=>SAVED.has(qid(q))).length} 題`:""}</span>${IC.chev}</div>
  ${Chg.card("rea")}
  <div class="card subj"><div class="ico" style="background:var(--pri)">${IC.check}</div>
    <div style="flex:1;min-width:0"><h2>${esc(title)}・普考</h2><p>不動產經紀人・${ys.length} 個年度・${fmt(qs.length)} 題</p></div>
    <button class="pill" id="swSubj">切換</button></div>
  <button class="cont" id="goSeq"><div class="ico">${IC.play}</div><div><h3>${S.pos[key]?"繼續答題":"開始答題"}</h3><p>第 ${p+1} 題・共 ${fmt(qs.length)} 題</p></div><div class="bar"><i style="width:${qs.length?((p+1)/qs.length*100).toFixed(1):0}%"></i></div></button>
  <button class="mock" id="goMock"><div class="ico">${IC.clock}</div><div><h3>模擬測驗</h3><p>${si<0?"4 科各 25 題":"25 題"}・${si<0?"120":"30"} 分鐘・60 分及格</p></div>${IC.chev}</button>
  ${Notes.card("rea",si)}
  <div class="sec">語音課程</div>
  <div class="card list"><button class="row" id="goVoice"><div class="ico c-teal">${PODIC.head}</div><div><h4>40 堂考點對談</h4><p>${Voice.playing()?"播放中，點這裡回到播放器":Voice.done()?`已聽完 ${Voice.done()} 堂，繼續聽`:"每堂約 6 分鐘，附逐句稿與課後題"}</p></div>${IC.chev}</button></div>
  ${TAG?(()=>{const cs=catStats(si),top=cs.slice(0,si<0?5:4),mx=cs.length?cs[0].n:1;return `<div class="sec" style="display:flex;justify-content:space-between"><span>高頻考點</span><span style="font-weight:500">依歷年出題數排序</span></div>
  <div class="card topics">${top.map((t,i)=>`<button class="tp" data-k="${t.s}-${t.c}"><span class="rk rk${i}">${i+1}</span><div class="tpm"><div class="tph"><b>${esc(t.name)}</b><span>${t.n} 題</span></div><div class="tpb"><i style="width:${t.n/mx*100}%"></i></div><small>${si<0?SHORT[t.s]+"・":""}占 ${Math.round(t.share*100)}%・${t.yrs} 個年度都考過・近 5 年 ${t.recent} 題${t.done?`・答對 ${Math.round(t.ok/t.done*100)}%`:""}</small></div></button>`).join("")}
  <div class="tpf"><button class="btn" id="goTopics">全部考點統計</button><button class="btn pri" id="goTop3">前三大考點集中練習</button></div></div>`})():""}
  <div class="sec">練習模式</div>
  <div class="card list">
    <button class="row" id="goYear"><div class="ico c-blue">${IC.folder}</div><div><h4>年度題組練習</h4><p>共 ${ys.length} 個年度（民國 ${ys[ys.length-1]}–${ys[0]} 年）</p></div>${IC.chev}</button>
    <button class="row" id="goRand"><div class="ico c-pur">${IC.shuffle}</div><div><h4>隨機練習</h4><p>從${si<0?"全部科目":"本科"}隨機抽 50 題</p></div>${IC.chev}</button>
    <button class="row ${ni?"":"dim"}" id="goImg"><div class="ico c-blue">${IC.image}</div><div><h4>只練圖表題</h4><p>${ni?`僅練習含公式、圖表的題目（${ni} 題）`:"本科沒有圖表題"}</p></div>${IC.chev}</button>
    <button class="row" id="goSearch"><div class="ico c-teal">${IC.search}</div><div><h4>關鍵字找題</h4><p>輸入法條、名詞，找出相關考古題</p></div>${IC.chev}</button>
  </div>
  <div class="sec">複習</div>
  <div class="card list">
    <button class="row ${nb?"":"dim"}" id="goBm"><div class="ico c-yel">${IC.bm}</div><div><h4>書籤複習</h4><p>${nb?`共 ${nb} 題`:"尚未標記任何題目"}</p></div>${IC.chev}</button>
    <button class="row ${nw?"":"dim"}" id="goWrong"><div class="ico c-red">${IC.redo}</div><div><h4>錯題複習</h4><p>${nw?`共 ${nw} 題待糾正`:"目前沒有錯題"}</p></div>${IC.chev}</button>
    <button class="row ${na?"":"dim"}" id="goAI"><div class="ico c-pur">${IC.spark}</div><div><h4>AI 解題紀錄</h4><p>${na?`看過 ${na} 題的 AI 解析${nar?`（封存 ${nar} 題）`:""}`:"尚未使用 AI 解題"}</p></div>${IC.chev}</button>
    <button class="row ${nn?"":"dim"}" id="goNote"><div class="ico c-org">${IC.note}</div><div><h4>筆記複習</h4><p>${nn?`共 ${nn} 則筆記`:"尚未寫任何筆記"}</p></div>${IC.chev}</button>
  </div>
  <div class="sec">學習進度</div>
  <div class="card prog">${(si<0?[0,1,2,3]:[si]).map(i=>progItem(SUBJ[i],subjStat(i))).join("")}${si>=0?"":""}</div>`;
  $("#swSubj").onclick=pickSubject;bindExamSeg();
  if(TAG){const cs=catStats(si);
    $("#home").querySelectorAll(".tp").forEach(b=>b.onclick=()=>catStart(cs.find(x=>x.s+"-"+x.c===b.dataset.k)));
    $("#goTopics").onclick=()=>topicSheet(si);
    $("#goTop3").onclick=()=>{const t3=si<0?[0,1,2,3].flatMap(s=>cs.filter(x=>x.s===s).slice(0,3)):cs.slice(0,3);start({key:"top3-"+si,title:"前三大考點",ids:shuffle(t3.flatMap(x=>x.ids)),fresh:true})};}
  $("#goSeq").onclick=()=>start({key,title:title+"・依序練習",ids:qs.map(qid),pos:p});
  $("#goVoice").onclick=()=>{VBACK="";location.hash="#v"};Notes.bind();Chg.bind();
  $("#goMock").onclick=startMock;
  $("#goYear").onclick=pickYear;
  $("#goRand").onclick=()=>{const ids=shuffle(qs.map(qid)).slice(0,50);start({key:"rand",title:"隨機練習",ids,pos:0,fresh:true})};
  $("#goImg").onclick=()=>ni?start({key:"img-"+si,title:"圖表題練習",ids:qs.filter(q=>q[6]).map(qid)}):toast("本科沒有圖表題");
  $("#goSearch").onclick=searchSheet;
  $("#goBm").onclick=()=>nb?start({key:"bm",title:"書籤複習",ids:Object.keys(S.bm).filter(id=>BYID[id]&&(si<0||BYID[id][1]===si)),pos:0,fresh:true}):toast("在答題頁按右下角的書籤就能收藏題目");
  $("#goWrong").onclick=()=>nw?start({key:"wrong",title:"錯題複習",ids:Object.keys(S.wrong).filter(id=>BYID[id]&&(si<0||BYID[id][1]===si)),pos:0,fresh:true,wrongMode:true}):toast("目前沒有錯題，繼續保持！");
  $("#goAI").onclick=aiLogSheet;
  $("#goNote").onclick=()=>nn?start({key:"note",title:"筆記複習",ids:Object.keys(S.notes).filter(id=>BYID[id]&&(si<0||BYID[id][1]===si)),pos:0,fresh:true}):toast("在答題頁按右下角的筆記鈕就能寫筆記");
}
function progItem(name,st){
  const okw=st.n?st.ok/st.n*100:0,bw=st.n?(st.done-st.ok)/st.n*100:0;
  return `<div class="it"><div class="hd"><b>${esc(name)}</b><span>已答 ${fmt(st.done)}/${fmt(st.n)}・正確率 ${st.done?Math.round(st.ok/st.done*100):0}%</span></div><div class="pbar"><i style="width:${okw}%;background:var(--ok)"></i><i style="width:${bw}%;background:#ef9a96"></i></div></div>`;
}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}

/* ---------- 底部面板 ---------- */
function sheet(html,onMount){
  const m=document.createElement("div");m.className="mask";m.innerHTML=`<div class="sheet"><div class="shd"><div class="grab"></div><button class="sx" aria-label="關閉">✕</button></div>${html}</div>`;
  document.body.appendChild(m);requestAnimationFrame(()=>m.classList.add("show"));
  let closed=false;const close=()=>{if(closed)return;closed=true;m.classList.remove("show");setTimeout(()=>m.remove(),200)};
  m.addEventListener("click",e=>{if(e.target===m)close()});
  m.querySelector(".sx").onclick=close;
  const sh=m.querySelector(".sheet"),hd=m.querySelector(".shd");let y0=null;
  hd.addEventListener("touchstart",e=>{y0=e.touches[0].clientY},{passive:true});
  hd.addEventListener("touchmove",e=>{if(y0==null)return;const dy=Math.max(0,e.touches[0].clientY-y0);sh.style.transform=`translateY(${dy}px)`},{passive:true});
  hd.addEventListener("touchend",e=>{if(y0==null)return;const dy=e.changedTouches[0].clientY-y0;y0=null;sh.style.transform="";if(dy>70)close()},{passive:true});
  onMount&&onMount(m.querySelector(".sheet"),close);return close;
}
function pickSubject(){
  sheet(`<h3>切換科目</h3>${[0,1,2,3,-1].map(i=>{const st=i<0?{n:QS.length}:subjStat(i);return `<button class="sbtn ${S.subj===i?"on":""}" data-i="${i}"><div class="ico ${i<0?"c-red":SICON[i]}" style="width:40px;height:40px;border-radius:12px">${i<0?IC.shuffle:IC.book}</div><div>${i<0?"全部科目":esc(SUBJ[i])}<small>${fmt(st.n)} 題</small></div></button>`}).join("")}`,(el,close)=>{
    el.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{S.subj=+b.dataset.i;save();close();renderHome()});
  });
}
function pickYear(){
  const si=S.subj,ys=years();
  sheet(`<h3>年度題組練習</h3>${ys.map(y=>{const qs=subjQs(si).filter(q=>q[0]===y);let d=0,o=0;qs.forEach(q=>{const h=S.hist[qid(q)];if(h){d++;if(h.ok)o++}});
    return `<button class="sbtn" data-y="${y}"><div class="ico c-blue" style="width:40px;height:40px;border-radius:12px">${IC.folder}</div><div>${y} 年${si<0?"（4 科）":""}<small>${qs.length} 題${d?`・已答 ${d}・答對 ${o}`:""}${aiCount(qs.map(qid))}</small></div><span class="r">${d===qs.length?"✓ 完成":""}</span></button>`}).join("")}`,(el,close)=>{
    el.querySelectorAll("[data-y]").forEach(b=>b.onclick=()=>{const y=+b.dataset.y;close();
      start({key:"y"+y+"-"+si,title:`${y} 年${si<0?"":"・"+SHORT[si]}`,ids:subjQs(si).filter(q=>q[0]===y).map(qid)})});
  });
}
function topicSheet(si){
  const cs=catStats(si),mx=Math.max(...cs.map(x=>x.n),1);let sort="n";
  sheet(`<h3>考點統計</h3><div class="seg" id="tsort"><button data-v="n" class="on">出題最多</button><button data-v="recent">近 5 年最多</button><button data-v="weak">我最弱</button></div><div id="tlist"></div><div class="about" style="font-size:13px">分類由 AI 依題目內容判斷，民國 ${years().slice(-1)[0]}–${years()[0]} 年共 ${fmt(subjQs(si).length)} 題。「我最弱」只列出已答 3 題以上的考點。</div>`,(el,close)=>{
    const draw=()=>{
      let L=cs.slice();
      if(sort==="recent")L.sort((a,b)=>b.recent-a.recent||b.n-a.n);
      if(sort==="weak")L=L.filter(x=>x.done>=3).sort((a,b)=>a.ok/a.done-b.ok/b.done);
      el.querySelector("#tlist").innerHTML=L.length?L.map((t,i)=>`<button class="sbtn tp2" data-k="${t.s}-${t.c}"><span class="rk ${i<3&&sort!=="weak"?"rk"+i:""}">${i+1}</span><div style="flex:1;min-width:0"><div class="tph"><b>${esc(t.full)}</b><span>${t.n} 題</span></div><div class="tpb"><i style="width:${t.n/mx*100}%"></i></div><small>${si<0?SHORT[t.s]+"・":""}占 ${Math.round(t.share*100)}%・${t.yrs} 個年度・近 5 年 ${t.recent} 題・${t.done?`已答 ${t.done}，答對 ${Math.round(t.ok/t.done*100)}%`:"尚未作答"}</small></div></button>`).join(""):`<div class="empty">還沒有考點答滿 3 題</div>`;
      el.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{close();catStart(cs.find(x=>x.s+"-"+x.c===b.dataset.k))});
    };
    el.querySelectorAll("#tsort button").forEach(b=>b.onclick=()=>{sort=b.dataset.v;el.querySelectorAll("#tsort button").forEach(x=>x.classList.toggle("on",x===b));draw()});
    draw();
  });
}
function searchSheet(){
  sheet(`<h3>關鍵字找題</h3><input class="search" id="kw" placeholder="例如：優先購買權、土地增值稅、斡旋金" enterkeyhint="search"><div id="kwres" class="empty">輸入兩個字以上開始搜尋</div>`,(el,close)=>{
    const inp=el.querySelector("#kw"),res=el.querySelector("#kwres");let found=[];
    setTimeout(()=>inp.focus(),250);
    inp.oninput=()=>{const k=inp.value.trim();if(k.length<2){res.className="empty";res.innerHTML="輸入兩個字以上開始搜尋";return}
      found=subjQs(S.subj).filter(q=>q[3].includes(k)||q[4].some(o=>o.includes(k)));
      res.className="";res.innerHTML=found.length?`<button class="btn pri" id="kwgo" style="margin-bottom:12px">練習這 ${found.length} 題</button>`+found.slice(0,30).map((q,i)=>`<button class="sbtn" data-i="${i}"><div style="min-width:0"><span style="font-size:15px">${esc(q[3].slice(0,60))}${q[3].length>60?"…":""}</span><small>${q[0]} 年・${SHORT[q[1]]}・第 ${q[2]} 題${SAVED.has(qid(q))?'・<span style="color:#6a3fd1">✨ 已有 AI 解析</span>':""}</small></div></button>`).join("")+(found.length>30?`<div class="empty">還有 ${found.length-30} 題，按上方按鈕全部練習</div>`:""):`<div class="empty">找不到「${esc(k)}」</div>`;
      const go=i=>{close();start({key:"kw",title:"搜尋：「"+k+"」",ids:found.map(qid),pos:i,fresh:true})};
      res.querySelector("#kwgo")&&(res.querySelector("#kwgo").onclick=()=>go(0));
      res.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>go(+b.dataset.i));
    };
  });
}

/* ---------- 答題 ---------- */
let cur=null,timerId=null;
function start(set){
  set.pos=set.pos||0;
  if(set.fresh||!S.sess[set.key]||set.exam)S.sess[set.key]={};
  if(!set.exam&&!set.fresh&&S.pos[set.key]!=null&&set.pos===0)set.pos=Math.min(S.pos[set.key],set.ids.length-1);
  cur=set;
  if(location.hash!=="#q")location.hash="#q";else showQuiz();
}
function startMock(){
  const si=S.subj;let ids=[];
  if(si<0){[0,1,2,3].forEach(i=>ids=ids.concat(shuffle(subjQs(i).map(qid)).slice(0,25)))}
  else ids=shuffle(subjQs(si).map(qid)).slice(0,25);
  sheet(`<h3>模擬測驗</h3><div class="about" style="margin-bottom:16px">從${si<0?"四科各隨機抽 25 題，共 100 題，限時 120 分鐘":esc(SUBJ[si])+"隨機抽 25 題，每題 4 分，限時 30 分鐘"}。作答時不顯示對錯，交卷後才計分，60 分及格。</div><div class="btns"><button class="btn" id="mc">取消</button><button class="btn org" id="mg">開始測驗</button></div>`,(el,close)=>{
    el.querySelector("#mc").onclick=close;
    el.querySelector("#mg").onclick=()=>{close();start({key:"exam",title:"模擬測驗",ids,exam:true,subj:si,limit:(si<0?120:30)*60,startAt:Date.now()})};
  });
}
function sess(){return S.sess[cur.key]||(S.sess[cur.key]={})}
function showQuiz(){
  ["home","stats","me","voice","notes"].forEach(t=>$("#"+t).classList.add("hide"));
  $("#tabbar").classList.add("hide");$("#quiz").classList.remove("hide");
  renderQ();window.scrollTo(0,0);if(cur.exam)runTimer();
}
function renderQ(){
  if(cur.ds)return dsRenderQ();
  const id=cur.ids[cur.pos],q=BYID[id],n=cur.ids.length,ses=sess(),pick=ses[id];
  const answered=pick!=null&&!cur.exam;
  const recite=S.recite&&!cur.exam;
  const showAns=answered||recite;
  const opts=q[4].map((o,i)=>{
    let c="";
    if(cur.exam){if(pick===i)c="sel pick"}
    else if(answered){if(i===pick)c=isRight(q,i)?"ok pick":"bad pick";else if(isRight(q,i)&&q[5]!=="*")c="right"}
    else if(recite&&isRight(q,i)&&q[5]!=="*")c="right";
    return `<button class="opt ${c}" data-i="${i}" ${answered?"disabled":""}><span class="no">${i+1}</span><span class="tx">${o?esc(o):`選項 ${"ABCD"[i]}（見上方原卷圖）`}</span></button>`}).join("");
  const note=S.notes[id];
  $("#quiz").innerHTML=`
  <div class="qtop"><div class="qnav">
    <button class="cbtn" id="qb" aria-label="返回">${IC.back}</button><div class="sp"></div>
    ${cur.exam?`<span class="timer" id="tm"></span>`:`<button class="cbtn" id="qr" aria-label="背題模式" style="${S.recite?"color:var(--pri);background:var(--pri-soft)":""}">${IC.eye}</button>`}
    <button class="cbtn" id="qf" aria-label="字體大小">大<small style="font-size:11px">小</small></button>
    <a class="cbtn" id="qp" aria-label="原卷" href="${PDF[q[0]+"-"+q[1]]||"#"}" target="_blank" rel="noopener" style="color:inherit">${IC.doc}</a>
  </div><div class="qbar"><i style="width:${(cur.pos+1)/n*100}%"></i></div></div>
  <div class="qbody" id="qbody">
    <div class="qmeta"><span class="chip">單選</span><span>${q[0]} 年・${SHORT[q[1]]}・第 ${q[2]} 題</span>${catName(q)?`<span class="cchip">${esc(catName(q))}</span>`:""}<span id="qai">${aiChip(id)}</span></div>
    ${q[6]?`<button class="qimg" id="qi" style="display:block;text-align:left"><img src="${BASE+q[6]}" alt="原卷題目截圖"><small>這題含公式或數字圖片，以考選部原卷截圖顯示・點圖放大</small></button>`:""}
    ${q[6]?"":`<p class="qtext">${esc(q[3])}</p>`}
    ${showAns?"":Chg.warn(id,cur.exam)}
    <div class="opts">${opts}</div>
    ${showAns?`<div class="explain"><b>正確答案：${ansText(q)}</b>${q[5].length>1&&q[5]!=="*"?"（考選部更正答案，兩者皆給分）":q[5]==="*"?"（考選部更正答案）":""}${note?`<div class="note">📝 ${esc(note)}</div>`:""}</div>${Chg.now(id)}`:""}
  </div>
  <div class="fab">
    ${cur.exam?"":`<button class="ai ${SAVED.has(id)?"has":""}" id="fa" aria-label="AI 解析">${IC.spark}</button>`}
    <button id="fn" aria-label="筆記" class="${note?"on":""}">${IC.note}</button>
    <button id="fbm" aria-label="書籤" class="${S.bm[id]?"on":""}">${IC.bm}</button>
  </div>
  <div class="qfoot">
    <button class="nav" id="qprev" ${cur.pos?"":"disabled"}>${IC.left}上一題</button>
    <button class="pos" id="qpos"><b>${cur.pos+1}</b> / ${fmt(n)} ${IC.down}</button>
    ${cur.exam&&cur.pos===n-1?`<button class="submit" id="qsub">交卷</button>`:`<button class="nav" id="qnext" ${cur.pos<n-1?"":"disabled"}>下一題${IC.right}</button>`}
  </div>`;
  $("#qb").onclick=leaveQuiz;
  $("#qi")&&($("#qi").onclick=()=>zoom(BASE+q[6]));
  $("#qf").onclick=()=>{const L=[17,20,23,26];S.fs=L[(L.indexOf(S.fs)+1)%L.length]||20;applyFs();save();toast("字體："+["小","中","大","特大"][L.indexOf(S.fs)])};
    $("#qr")&&($("#qr").onclick=()=>{S.recite=!S.recite;save();renderQ();toast(S.recite?"背題模式：直接顯示答案":"練習模式：作答後顯示答案")});
  $("#quiz").querySelectorAll(".opt").forEach(b=>b.onclick=()=>choose(+b.dataset.i));
  $("#qprev").onclick=()=>go(-1);
  $("#qnext")&&($("#qnext").onclick=()=>go(1));
  $("#qsub")&&($("#qsub").onclick=confirmSubmit);
  $("#qpos").onclick=cardSheet;
  $("#fbm").onclick=()=>{if(S.bm[id])delete S.bm[id];else S.bm[id]=Date.now();save();$("#fbm").classList.toggle("on",!!S.bm[id]);toast(S.bm[id]?"已加入書籤":"已移除書籤")};
  $("#fn").onclick=()=>noteSheet(id);
  $("#fa")&&($("#fa").onclick=()=>aiSheet(q,pick));
  Chg.bindQ();if(cur.exam)tick();
  if(!cur.exam){S.pos[cur.key]=cur.pos;save()}
}
function zoom(src){
  const m=document.createElement("div");m.className="zoom";
  m.innerHTML=`<div class="zin"><img src="${src}" alt="原卷題目截圖"></div><button class="cbtn zx" aria-label="關閉">✕</button><div class="zh">左右滑動查看・按 ✕ 關閉</div>`;
  document.body.appendChild(m);m.querySelector(".zx").onclick=()=>m.remove();
}
function choose(i){
  const id=cur.ids[cur.pos],q=BYID[id],ses=sess();
  if(cur.exam){ses[id]=i;save();renderQ();return}
  if(ses[id]!=null)return;
  ses[id]=i;const ok=isRight(q,i);
  S.hist[id]={ok,c:i,t:Date.now()};
  if(ok){if(cur.wrongMode)delete S.wrong[id]}else S.wrong[id]=Date.now();
  save();renderQ();
  if(ok&&S.autoNext&&cur.pos<cur.ids.length-1)setTimeout(()=>{if(cur&&cur.ids[cur.pos]===id)go(1)},650);
}
function go(d){const p=cur.pos+d;if(p<0||p>=cur.ids.length)return;cur.pos=p;renderQ();window.scrollTo(0,0)}
function leaveQuiz(){
  if(cur&&cur.exam){sheet(`<h3>離開模擬測驗？</h3><div class="about">離開後這次作答不會保留。</div><div class="btns"><button class="btn" id="a1">繼續作答</button><button class="btn org" id="a2">交卷</button></div><button class="btn" id="a3" style="margin-top:10px;background:none;color:var(--bad)">放棄並離開</button>`,(el,close)=>{
    el.querySelector("#a1").onclick=close;el.querySelector("#a2").onclick=()=>{close();submit()};el.querySelector("#a3").onclick=()=>{close();cur=null;stopTimer();history.back()}});return}
  cur=null;history.length>1?history.back():(location.hash="",route());
}
function cardSheet(){
  const ses=sess();
  sheet(`<h3>答題卡</h3><div class="legend">${cur.exam||cur.ds?`<span><i style="background:var(--pri-soft)"></i>${cur.ds?"已練習":"已作答"}</span>`:`<span><i style="background:var(--ok-soft)"></i>答對</span><span><i style="background:var(--bad-soft)"></i>答錯</span>`}<span><i style="background:#f2f4f8"></i>未作答</span>${cur.exam?"":`<span><i style="background:#7c4ddc;border-radius:50%;width:9px;height:9px"></i>${cur.ds?"已有 AI 擬答":"已有 AI 解析"}</span>`}</div><div class="grid">${cur.ids.map((id,i)=>{const p=ses[id];let c="";if(cur.ds){if(dsDone(id))c="done"}else if(p!=null)c=cur.exam?"done":isRight(BYID[id],p)?"ok":"bad";return `<button class="${c} ${i===cur.pos?"cur":""}" data-i="${i}">${i+1}${!cur.exam&&SAVED.has(id)?'<i class="aidot"></i>':""}</button>`}).join("")}</div>${cur.exam?`<button class="btn org" id="cs" style="margin-top:16px;width:100%">交卷</button>`:cur.ds?"":`<button class="btn" id="cr" style="margin-top:16px;width:100%">清除本組作答，重新開始</button>`}`,(el,close)=>{
    el.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{close();cur.pos=+b.dataset.i;renderQ();window.scrollTo(0,0)});
    const cr=el.querySelector("#cr");cr&&(cr.onclick=()=>{S.sess[cur.key]={};cur.pos=0;save();close();renderQ();toast("已清除，從第 1 題重新開始")});
    const cs=el.querySelector("#cs");cs&&(cs.onclick=()=>{close();confirmSubmit()});
    const c=el.querySelector(".cur");c&&c.scrollIntoView({block:"center"});
  });
}
function noteSheet(id){
  sheet(`<h3>我的筆記</h3><textarea id="nt" placeholder="寫下解題重點、法條或口訣…">${esc(S.notes[id]||"")}</textarea><div class="btns"><button class="btn" id="nd">${S.notes[id]?"刪除":"取消"}</button><button class="btn pri" id="ns">儲存</button></div>`,(el,close)=>{
    const t=el.querySelector("#nt");setTimeout(()=>t.focus(),250);
    el.querySelector("#nd").onclick=()=>{delete S.notes[id];save();close();renderQ()};
    el.querySelector("#ns").onclick=()=>{const v=t.value.trim();if(v)S.notes[id]=v;else delete S.notes[id];save();close();renderQ();toast("筆記已儲存")};
  });
}
function delatex(t){
  t=t.replace(/\$\$?([^$\n]+?)\$\$?/g,"$1").replace(/\\\(|\\\)|\\\[|\\\]/g,"");
  t=t.replace(/\\(left|right|bigl|bigr|Bigl|Bigr|big|Big)\s*(\\\{|\\\}|[()\[\]|.])/g,(m,a,d)=>d==="."?"":d.replace("\\",""));
  t=t.replace(/\\(text|mathrm|mathbf|textbf|operatorname|mbox)\s*\{([^{}]*)\}/g,"$2");
  const frac=(a,b)=>{const w=x=>/^[\d.,%\s]+$|^[^\s+\-×÷*/]+$/.test(x.trim())?x.trim():"("+x.trim()+")";return w(a)+"/"+w(b)};
  for(let i=0;i<6;i++){const u=t.replace(/\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g,(m,a,b)=>frac(a,b)).replace(/\\sqrt\s*\{([^{}]*)\}/g,"√($1)").replace(/\^\{([^{}]*)\}/g,"^$1").replace(/_\{([^{}]*)\}/g,"_$1");if(u===t)break;t=u}
  const sym={times:"×",cdot:"×",ast:"×",div:"÷",pm:"±",mp:"∓",le:"≤",leq:"≤",leqslant:"≤",ge:"≥",geq:"≥",geqslant:"≥",neq:"≠",ne:"≠",approx:"≈",fallingdotseq:"≒",risingdotseq:"≓",doteq:"≐",simeq:"≃",sim:"～",cong:"≅",equiv:"≡",lt:"<",gt:">",ll:"≪",gg:"≫",rightarrow:"→",Rightarrow:"⇒",longrightarrow:"→",Longrightarrow:"⇒",leftarrow:"←",Leftarrow:"⇐",leftrightarrow:"↔",Leftrightarrow:"⇔",iff:"⇔",implies:"⇒",to:"→",infty:"∞",sum:"Σ",prod:"Π",Delta:"Δ",delta:"δ",alpha:"α",beta:"β",gamma:"γ",theta:"θ",lambda:"λ",mu:"μ",pi:"π",sigma:"σ",rho:"ρ",therefore:"∴",because:"∵",circ:"°",degree:"°",prime:"′",cdots:"⋯",ldots:"…",dots:"…",vdots:"⋮",times:"×",percent:"%",bullet:"•",checkmark:"✓",square:"□",star:"★"};
  t=t.replace(/\\([A-Za-z]+)(?![A-Za-z])\s?/g,(m,k)=>k in sym?sym[k]+(/\s$/.test(m)?" ":""):(/^(quad|qquad|space|enspace)$/.test(k)?" ":(/^(displaystyle|textstyle|limits|nolimits|boxed|underline|overline|hat|bar|vec|tilde)$/.test(k)?"":k+(/\s$/.test(m)?" ":""))));
  t=t.replace(/(^|[^\\])\{([^{}\n]*)\}/g,"$1$2");
  return t.replace(/\\[,;:! ]/g," ").replace(/\\%/g,"%").replace(/\\\{/g,"{").replace(/\\\}/g,"}").replace(/\((-?[\d.,]+)\)\s*\/\s*\((-?[\d.,]+)\)/g,"$1/$2").replace(/\(\(([^()]*)\)\)/g,"($1)");
}
function md(t){
  let h=esc(delatex(t)).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/^#{1,4}\s*(.+)$/gm,"<b>$1</b>").replace(/^\s*[-*]\s+/gm,"• ").replace(/^&gt;\s?/gm,"");
  return h.replace(/\n{2,}/g,"<br><br>").replace(/\n/g,"<br>");
}
function logAI(id){S.ai=S.ai||{};S.ai[id]=Date.now();save()}
function aiAll(si){return Object.keys(S.ai||{}).filter(id=>BYID[id]&&(si<0||BYID[id][1]===si)).sort((a,b)=>S.ai[b]-S.ai[a])}
function aiIds(si){const A=S.aiArc||{};return aiAll(si).filter(id=>!A[id])}
function aiArcIds(si){const A=S.aiArc||{};return aiAll(si).filter(id=>A[id]).sort((a,b)=>A[b]-A[a])}
function aiArc(id,on){S.aiArc=S.aiArc||{};if(on)S.aiArc[id]=Date.now();else delete S.aiArc[id];save()}
function fmtT(t){const d=new Date(t);return `${d.getMonth()+1}/${d.getDate()} ${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}`}
function aiLogSheet(){
  const si=S.subj;
  sheet(`<h3>AI 解題紀錄</h3><div id="alist"></div>`,(el,close)=>{
    const row=(id,arc)=>{const q=BYID[id],h=S.hist[id];return `<div style="display:flex;gap:8px;align-items:stretch;margin-bottom:10px;${arc?"opacity:.75":""}"><button class="sbtn" data-id="${id}" style="margin:0;flex:1;min-width:0"><div style="min-width:0;flex:1"><span style="font-size:15px">${esc(q[3].slice(0,56))}${q[3].length>56?"…":""}</span><small>${q[0]} 年・${SHORT[q[1]]}・第 ${q[2]} 題${catName(q)?"・"+esc(catName(q)):""}・${fmtT(S.ai[id])}</small></div><span class="r" style="color:${h?(h.ok?"var(--ok)":"var(--bad)"):"var(--sub)"}">${h?(h.ok?"答對":"答錯"):""}</span></button><button class="${arc?"aiUn":"aiAr"}" data-a="${id}" style="flex:none;width:58px;border-radius:16px;background:${arc?"var(--pri-soft)":"#eef1f6"};color:${arc?"var(--pri)":"var(--sub)"};font-size:14px;font-weight:700;line-height:1.3">${arc?"放回<br>上方":"封存"}</button></div>`};
    const draw=()=>{const ids=aiIds(si),arc=aiArcIds(si);
      let h=`<div class="about" style="margin-bottom:10px">${si<0?"全部科目":esc(SUBJ[si])}・${ids.length} 題${arc.length?`・已封存 ${arc.length} 題`:""}。最新的在最上面，點題目可直接看解析；看懂的題目按「封存」移到最下面。</div>`;
      h+=ids.length?`<div class="btns" style="margin:0 0 14px"><button class="btn pri" id="aiPr">把這 ${ids.length} 題再練一次</button></div>`+ids.map(id=>row(id,false)).join(""):`<div class="empty">${arc.length?"上方的題目都封存了":"還沒有 AI 解題紀錄<br>答題時按右下角藍色 ✨ 看解析，就會記在這裡"}</div>`;
      if(arc.length)h+=`<div class="sec" style="margin:22px 2px 10px">已封存（${arc.length}）</div>`+arc.map(id=>row(id,true)).join("");
      if(ids.length||arc.length)h+=`<button class="btn" id="aiClr" style="width:100%;margin-top:14px;color:var(--bad)">清除全部紀錄</button>`;
      el.querySelector("#alist").innerHTML=h;
      el.querySelectorAll("[data-id]").forEach(b=>b.onclick=()=>aiView(b.dataset.id,draw));
      el.querySelectorAll(".aiAr").forEach(b=>b.onclick=()=>{aiArc(b.dataset.a,true);draw();renderHome();toast("已封存，移到最下面")});
      el.querySelectorAll(".aiUn").forEach(b=>b.onclick=()=>{aiArc(b.dataset.a,false);draw();renderHome();toast("已放回上方")});
      const pr=el.querySelector("#aiPr");pr&&(pr.onclick=()=>{close();start({key:"ailog",title:"AI 解題紀錄",ids:aiIds(si),fresh:true})});
      const cl=el.querySelector("#aiClr");cl&&(cl.onclick=()=>confirmSheet("清除 AI 解題紀錄？","會清除這個科目的全部紀錄（含已封存）。答題紀錄和已存的解析不受影響。",()=>{ids.concat(arc).forEach(id=>{delete S.ai[id];S.aiArc&&delete S.aiArc[id]});save();draw();renderHome()}));
    };
    draw();
  });
}
function aiView(id,redraw){
  const q=BYID[id],c=aiCache(),txt=c[id];
  sheet(`<div class="qmeta" style="margin-bottom:10px"><span class="chip">單選</span><span style="font-size:15px">${q[0]} 年・${SHORT[q[1]]}・第 ${q[2]} 題</span></div>
  ${q[6]?`<img src="${BASE+q[6]}" alt="原卷題目截圖" style="width:100%;border:1px solid var(--line);border-radius:12px;margin-bottom:10px">`:`<p style="font-size:18px;line-height:1.6;margin:0 0 10px;font-weight:500">${esc(q[3])}</p>`}
  <div style="font-size:16px;line-height:1.6;margin-bottom:12px">${q[4].map((o,i)=>`<div style="padding:4px 0;${isRight(q,i)&&q[5]!=="*"?"color:var(--ok);font-weight:700":""}">${i+1}. ${o?esc(o):"（見原卷圖）"}${isRight(q,i)&&q[5]!=="*"?" ✓":""}</div>`).join("")}</div>
  ${Chg.now(id,1)}<div id="avOut" class="explain" style="margin-top:0">${txt?md(txt):"解析載入中…"}</div>
  <div class="btns"><button class="btn" id="avDel">刪除這筆紀錄</button><button class="btn pri" id="avGo">練習這題</button></div>`,(el,close)=>{
    if(!txt)fetch("/api/explain?id="+id).then(r=>r.json()).then(d=>{if(d.text){const c2=aiCache();c2[id]=d.text;try{localStorage.setItem("rea_ai",JSON.stringify(c2))}catch(e){}el.querySelector("#avOut").innerHTML=md(d.text);markSaved(id)}else throw 0}).catch(()=>{el.querySelector("#avOut").textContent="解析載入失敗，請稍後再試。"});
    el.querySelector("#avDel").onclick=()=>{delete S.ai[id];S.aiArc&&delete S.aiArc[id];save();close();redraw&&redraw();renderHome()};
    el.querySelector("#avGo").onclick=()=>{document.querySelectorAll(".mask").forEach(m=>m.remove());start({key:"ai1",title:"AI 解題紀錄",ids:[id],fresh:true})};
  });
}
function aiCache(){try{return JSON.parse(localStorage.getItem("rea_ai")||"{}")}catch(e){return{}}}
function aiSheet(q,pick){
  const id=qid(q);
  const txt=`請用繁體中文（台灣用語）解析這題不動產經紀人普考考古題（${q[0]} 年 ${SUBJ[q[1]]} 第 ${q[2]} 題），說明正確答案的理由、引用相關法條，並逐一說明其他選項。\n\n${q[3]}\n${q[4].map((o,i)=>`(${"ABCD"[i]}) ${o}`).join("\n")}\n\n考選部公布答案：${q[5]==="*"?"本題一律給分":q[5].split("").join(" 或 ")}`;
  const u="https://claude.ai/new?q="+encodeURIComponent(txt);
  sheet(`<h3>✨ Gemini 解題</h3>${pick==null&&!S.recite?`<div class="about" style="margin-bottom:10px">提醒：解析會直接公布答案，建議先作答。</div>`:""}${Chg.now(id,1)}<div id="aiOut" class="explain" style="margin-top:0;min-height:120px"></div><div class="about" style="font-size:13px;margin-top:8px">AI 解析僅供參考，法條以全國法規資料庫為準。</div><div class="btns"><button class="btn" id="aiRe">重新解析</button><a class="btn" href="${u}" target="_blank" rel="noopener">改問 Claude</a></div>`,(el,close)=>{
    const out=el.querySelector("#aiOut");
    let shown=false;
    const run=async(force)=>{
      const c=aiCache();shown=false;
      if(c[id]&&!force){out.innerHTML=md(c[id]);logAI(id);shown=true;return}
      let n=0;out.innerHTML=`<span id="aiw">Gemini 正在解題…</span>`;
      const tm=setInterval(()=>{n++;const w=el.querySelector("#aiw");w&&(w.textContent=`Gemini 正在解題…已等 ${n} 秒（通常 20–40 秒）`)},1000);
      try{
        const r=await fetch("/api/explain?id="+id+(force?"&r="+Date.now():""));
        const d=await r.json().catch(()=>({}));
        if(!r.ok||!d.text)throw Object.assign(new Error(d.error||""),{status:r.status});
        const c2=aiCache();c2[id]=d.text;const ks=Object.keys(c2);if(ks.length>800)delete c2[ks[0]];
        try{localStorage.setItem("rea_ai",JSON.stringify(c2))}catch(e){}
        out.innerHTML=md(d.text);logAI(id);shown=true;markSaved(id);
      }catch(e){
        out.innerHTML=`<span style="color:var(--bad)">${e.status===429?"Gemini 免費額度暫時用完了，請稍後再試，或按「改問 Claude」。":e.status===503?"Gemini 目前太忙，請過一下再按「重新解析」。":"解析失敗，請按「重新解析」再試一次。"}</span>`;
      }finally{clearInterval(tm)}
    };
    el.querySelector("#aiRe").onclick=()=>{
      if(!shown)return run(false);
      confirmSheet("確定要重新解析？","這題的 AI 解析是所有使用者共用的。重新解析會請 Gemini 重寫一份，<b>取代目前大家看到的版本</b>，舊的解析無法復原。<br><br>建議只在目前的解析明顯有錯時使用。約需 20–40 秒。",()=>run(true));
    };
    run(false);
  });
}
/* 模擬測驗計時與交卷 */
function runTimer(){stopTimer();timerId=setInterval(tick,1000)}
function stopTimer(){clearInterval(timerId);timerId=null}
function tick(){
  if(!cur||!cur.exam)return;
  const left=Math.max(0,cur.limit-Math.floor((Date.now()-cur.startAt)/1000));
  const e=$("#tm");if(e){e.textContent=`${String(left/60|0).padStart(2,"0")}:${String(left%60).padStart(2,"0")}`;e.classList.toggle("warn",left<300)}
  if(left<=0){stopTimer();toast("時間到，自動交卷");submit()}
}
function confirmSubmit(){
  const ses=sess(),un=cur.ids.filter(id=>ses[id]==null).length;
  sheet(`<h3>確定交卷？</h3><div class="about">${un?`還有 <b style="color:var(--bad)">${un}</b> 題未作答，未作答以答錯計算。`:"全部題目都已作答。"}</div><div class="btns"><button class="btn" id="s1">再檢查</button><button class="btn org" id="s2">交卷</button></div>`,(el,close)=>{
    el.querySelector("#s1").onclick=close;el.querySelector("#s2").onclick=()=>{close();submit()}});
}
function submit(){
  stopTimer();const ses=sess(),ids=cur.ids;let ok=0;const per={};
  ids.forEach(id=>{const q=BYID[id],p=ses[id],r=p!=null&&isRight(q,p);if(r)ok++;
    per[q[1]]=per[q[1]]||{n:0,ok:0};per[q[1]].n++;if(r)per[q[1]].ok++;
    if(p!=null){S.hist[id]={ok:r,c:p,t:Date.now()};if(!r)S.wrong[id]=Date.now()}else S.wrong[id]=Date.now()});
  const score=Math.round(ok/ids.length*100),used=Math.min(cur.limit,Math.round((Date.now()-cur.startAt)/1000));
  const rec={t:Date.now(),subj:cur.subj,n:ids.length,ok,score,used,ids,ans:ids.map(id=>ses[id]==null?-1:ses[id])};
  S.exams.unshift(rec);S.exams=S.exams.slice(0,50);save();
  showResult(rec,per);
}
function showResult(rec,per){
  const pass=rec.score>=60,col=pass?"var(--ok)":"var(--bad)";
  per=per||(()=>{const p={};rec.ids.forEach((id,i)=>{const q=BYID[id];if(!q)return;p[q[1]]=p[q[1]]||{n:0,ok:0};p[q[1]].n++;if(rec.ans[i]>=0&&isRight(q,rec.ans[i]))p[q[1]].ok++});return p})();
  cur={key:"examview",title:"測驗檢討",ids:rec.ids,pos:0,resultView:true};S.sess.examview={};rec.ids.forEach((id,i)=>{if(rec.ans[i]>=0)S.sess.examview[id]=rec.ans[i]});
  $("#quiz").innerHTML=`<div class="qtop"><div class="qnav"><button class="cbtn" id="rb">${IC.back}</button></div></div>
  <div class="view" style="padding-top:0"><div class="result">
    <div class="ring" style="background:conic-gradient(${col} ${rec.score*3.6}deg,#e8ebf1 0)"><div style="position:absolute;inset:14px;background:var(--bg);border-radius:50%;display:grid;place-items:center"><div><b style="color:${col}">${rec.score}</b><small>分</small></div></div></div>
    <span class="badge ${pass?"pass":"fail"}">${pass?"及格 🎉":"未及格，再加油"}</span>
    <div class="about">答對 ${rec.ok} / ${rec.n} 題・用時 ${rec.used/60|0} 分 ${rec.used%60} 秒</div></div>
    ${Object.keys(per).length>1?`<div class="card prog" style="margin:10px 0 18px">${Object.keys(per).map(k=>`<div class="it"><div class="hd"><b>${SUBJ[k]}</b><span>${per[k].ok}/${per[k].n}・${Math.round(per[k].ok/per[k].n*100)} 分</span></div><div class="pbar"><i style="width:${per[k].ok/per[k].n*100}%;background:var(--ok)"></i></div></div>`).join("")}</div>`:""}
    <div class="btns"><button class="btn pri" id="rv">逐題檢討</button><button class="btn" id="rw">只看錯題</button></div>
    <button class="btn" id="rh" style="margin-top:10px;width:100%">回到首頁</button></div>`;
  $("#rb").onclick=$("#rh").onclick=()=>{cur=null;tab="home";location.hash="";route()};
  $("#rv").onclick=()=>{cur.resultView=false;renderQ()};
  $("#rw").onclick=()=>{const w=rec.ids.filter((id,i)=>!(rec.ans[i]>=0&&isRight(BYID[id],rec.ans[i])));if(!w.length){toast("全對，沒有錯題！");return}cur.ids=w;cur.pos=0;cur.resultView=false;renderQ()};
  window.scrollTo(0,0);
}
/* 左右滑動換題 */
(()=>{let x0=null,y0=0;document.addEventListener("touchstart",e=>{if(!cur||$("#quiz").classList.contains("hide")||document.querySelector(".mask"))return;x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
document.addEventListener("touchend",e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>70&&Math.abs(dy)<50&&$("#qprev"))go(dx<0?1:-1)},{passive:true})})();

/* ---------- 成績 ---------- */
function renderStats(){
  if(S.exam==="ds")return dsStats();
  const h=Object.values(S.hist),done=h.length,ok=h.filter(x=>x.ok).length;
  const today=new Date().toDateString(),td=h.filter(x=>new Date(x.t).toDateString()===today).length;
  $("#stats").innerHTML=`<div class="ptitle">成績</div>
  <div class="stats"><div class="stat"><b>${fmt(done)}</b><span>累計答題</span></div><div class="stat"><b>${done?Math.round(ok/done*100):0}%</b><span>正確率</span></div><div class="stat"><b>${td}</b><span>今日答題</span></div></div>
  <div class="sec">各科進度</div><div class="card prog" style="margin-bottom:22px">${[0,1,2,3].map(i=>progItem(SUBJ[i],subjStat(i))).join("")}</div>
  ${TAG?(()=>{const w=catStats(-1).filter(x=>x.done>=3).sort((a,b)=>a.ok/a.done-b.ok/b.done).slice(0,5);return `<div class="sec">弱點考點</div><div class="card list">${w.length?w.map(t=>`<button class="row wk" data-k="${t.s}-${t.c}"><div class="ico ${SICON[t.s]}">${IC.book}</div><div style="min-width:0"><h4>${esc(t.name)}</h4><p>${SHORT[t.s]}・已答 ${t.done} 題</p></div><span class="score ${t.ok/t.done>=.6?"pass":"fail"}">${Math.round(t.ok/t.done*100)}%</span></button>`).join(""):`<div class="empty">每個考點答滿 3 題後，這裡會列出正確率最低的考點</div>`}</div>`})():""}
  <div class="sec">模擬測驗紀錄</div>
  <div class="card list hist">${S.exams.length?S.exams.map((r,i)=>{const d=new Date(r.t);return `<button class="row" data-i="${i}"><div class="ico ${r.subj<0?"c-red":SICON[r.subj]||"c-blue"}">${IC.clock}</div><div><h4>${r.subj<0?"全部科目":esc(SUBJ[r.subj])}</h4><p>${d.getMonth()+1}/${d.getDate()} ${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}・答對 ${r.ok}/${r.n}</p></div><span class="score ${r.score>=60?"pass":"fail"}">${r.score}</span></button>`}).join(""):`<div class="empty">還沒有模擬測驗紀錄<br>到「學習」按「模擬測驗」試試看</div>`}</div>`;
  if(TAG){const cs=catStats(-1);$("#stats").querySelectorAll(".wk").forEach(b=>b.onclick=()=>catStart(cs.find(x=>x.s+"-"+x.c===b.dataset.k)))}
  $("#stats").querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{const r=S.exams[+b.dataset.i];location.hash="#q";$("#home").classList.add("hide");$("#stats").classList.add("hide");$("#tabbar").classList.add("hide");$("#quiz").classList.remove("hide");showResult(r)});
}
/* ---------- 我的 ---------- */
function renderMe(){
  const sw=(id,on,label,sub)=>`<button class="set" id="${id}"><div>${label}${sub?`<br><span>${sub}</span>`:""}</div><i class="sw ${on?"on":""}"></i></button>`;
  $("#me").innerHTML=`<div class="ptitle">我的</div>
  <div class="sec">作答設定</div>
  <div class="card list">
    ${sw("s_auto",S.autoNext,"答對自動跳下一題","")}
    ${sw("s_rec",S.recite,"背題模式","題目直接顯示正確答案")}
    <button class="set" id="s_fs"><div>題目字體大小</div><span>${["小","中","大","特大"][[17,20,23,26].indexOf(S.fs)]||"中"}　›</span></button>
  </div>
  <div class="sec">學習資料</div>
  <div class="card list">
    <button class="set" id="s_exp"><div>複製備份碼<br><span>換手機或清除瀏覽器前，複製後貼到備忘錄保存</span></div><span>›</span></button>
    <button class="set" id="s_imp"><div>貼上備份碼還原<br><span>貼上之前複製的備份碼</span></div><span>›</span></button>
    <button class="set" id="s_wclr"><div>清空錯題</div><span>${Object.keys(S.wrong).length} 題　›</span></button>
    <button class="set" id="s_rst"><div style="color:var(--bad)">重設全部進度</div><span>›</span></button>
  </div>
  <div class="sec">加到主畫面</div>
  <div class="card about" style="padding:16px 18px;margin-bottom:22px">iPhone：用 Safari 開啟本頁網址 → 按下方「分享」→「加入主畫面」，就能從主畫面一鍵開啟。學習紀錄存在這台裝置的瀏覽器裡，換手機前請先複製備份碼。</div>
  <div class="sec">關於題庫</div>
  <div class="card about" style="padding:16px 18px">題目與答案來自<a href="https://wwwq.moex.gov.tw/exam/wFrmExamQandASearch.aspx" target="_blank" rel="noopener">考選部考畢試題查詢平臺</a>，收錄民國 ${years().slice(-1)[0]}–${years()[0]} 年專技普考不動產經紀人四科測驗題，共 ${fmt(QS.length)} 題，並已套用考選部更正答案；${DS?`以及地政士四科申論題 ${DS.q.length} 題（考選部未公布申論題答案，擬答由 AI 產生，僅供參考）`:"以及地政士四科申論題"}。答題頁右上角的文件圖示可開啟該題的原始試卷。題目文字由 PDF 轉換，若與原卷不同，以原卷為準。</div>
  `;
  $("#s_auto").onclick=()=>{S.autoNext=!S.autoNext;save();renderMe()};
  $("#s_rec").onclick=()=>{S.recite=!S.recite;save();renderMe()};
  $("#s_fs").onclick=()=>{const L=[17,20,23,26];S.fs=L[(L.indexOf(S.fs)+1)%4]||20;applyFs();save();renderMe()};
  $("#s_exp").onclick=()=>{const t=JSON.stringify(Object.assign({},S,{voice:Voice.data()}));(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast("備份碼已複製，請貼到備忘錄保存"),()=>sheet(`<h3>備份碼</h3><div class="about" style="margin-bottom:10px">請全選後複製保存：</div><textarea readonly>${esc(t)}</textarea>`))};
  $("#s_imp").onclick=()=>sheet(`<h3>貼上備份碼</h3><textarea id="bk" placeholder="把之前複製的備份碼貼在這裡"></textarea><div class="btns"><button class="btn" id="b1">取消</button><button class="btn pri" id="b2">還原</button></div>`,(el,close)=>{el.querySelector("#b1").onclick=close;el.querySelector("#b2").onclick=()=>{try{const d=JSON.parse(el.querySelector("#bk").value);if(d.v!==1)throw 0;const vd=d.voice;delete d.voice;S=fill(d);if(vd)Voice.set(vd);save();applyFs();close();renderMe();toast("已還原學習紀錄")}catch(e){toast("備份碼格式不正確")}}});
  $("#s_wclr").onclick=()=>confirmSheet("清空所有錯題？","錯題複習清單會變成空的，答題紀錄保留。",()=>{S.wrong={};save();renderMe()});
  $("#s_rst").onclick=()=>confirmSheet("重設全部進度？","答題紀錄、錯題、書籤、筆記、測驗紀錄與課程進度都會刪除，無法復原。建議先備份。",()=>{S=fill({v:1});Voice.set(null);save();applyFs();renderMe();toast("已重設")});
}
function confirmSheet(t,d,fn){sheet(`<h3>${t}</h3><div class="about">${d}</div><div class="btns"><button class="btn" id="c1">取消</button><button class="btn" id="c2" style="background:var(--bad);color:#fff">確定</button></div>`,(el,close)=>{el.querySelector("#c1").onclick=close;el.querySelector("#c2").onclick=()=>{close();fn()}})}


/* ---------- 地政士（申論題） ---------- */
const DSBASE="https://cdn.jsdelivr.net/gh/yellowmangoman/exam@ac1063c6a530a8ac1db1bdf9f60f10ab19b51b16/ds/";
const DSSHORT=["民法與信託法","土地法規","土地登記實務","土地稅法規"];
let DS=null,DBY={},dsLoading=null;
function loadDS(){
  if(DS)return Promise.resolve(DS);
  return dsLoading||(dsLoading=fetch(DSBASE+"questions.json").then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{DS=d;d.q.forEach(q=>DBY[dsid(q)]=q);return d}).catch(e=>{dsLoading=null;throw e}));
}
function dsid(q){return "d"+q[0]+"-"+q[1]+"-"+q[2]}
function dsQs(si){return si<0?DS.q:DS.q.filter(q=>q[1]===si)}
function dsYears(){return [...new Set(DS.q.map(q=>q[0]))].sort((a,b)=>b-a)}
function dsDone(id){return !!((S.dsAns||{})[id]||(S.dsAI||{})[id])}
function dsFilt(o,si){return Object.keys(o||{}).filter(id=>DBY[id]&&(si<0||DBY[id][1]===si))}
function examSeg(){return `<div class="seg" id="exSeg" style="margin-bottom:14px"><button data-x="rea" class="${S.exam!=="ds"?"on":""}">不動產經紀人</button><button data-x="ds" class="${S.exam==="ds"?"on":""}">地政士</button></div>`}
function bindExamSeg(){document.querySelectorAll("#exSeg button").forEach(b=>b.onclick=()=>{if(S.exam===b.dataset.x)return;S.exam=b.dataset.x;save();renderHome();window.scrollTo(0,0);toast(S.exam==="ds"?"已切換到地政士（申論題）":"已切換到不動產經紀人")})}
function dsHome(){
  if(!DS){$("#home").innerHTML=examSeg()+`<div class="empty" id="dsl">地政士題庫載入中…</div>`;bindExamSeg();
    loadDS().then(()=>{if(S.exam==="ds"&&tab==="home"&&$("#quiz").classList.contains("hide"))renderHome()},()=>{const e=$("#dsl");e&&(e.textContent="地政士題庫載入失敗，請檢查網路後重新整理。")});return}
  const si=S.dsSubj,qs=dsQs(si),key="ds-seq-"+si,p=Math.min(S.pos[key]||0,qs.length-1),ys=dsYears();
  const nb=dsFilt(S.dsBm,si).length,na=dsFilt(S.dsAns,si).length,ni=dsFilt(S.dsAI,si).length;
  const title=si<0?"全部科目":DS.subjects[si];
  $("#home").innerHTML=`${examSeg()}
  <div class="notice"><span class="tag">說明</span><span class="txt">${SAVED.size?`${si<0?"":"本科"}已有 AI 擬答 ${qs.filter(q=>SAVED.has(dsid(q))).length} 題・`:""}地政士專業科目全為申論題，考選部不公布答案；擬答由 AI 產生，僅供參考</span></div>
  ${Chg.card("ds")}
  <div class="card subj"><div class="ico" style="background:#0f9d8a">${IC.note}</div>
    <div style="flex:1;min-width:0"><h2>${esc(title)}</h2><p>地政士普考・申論題・${ys.length} 個年度・${qs.length} 題</p></div>
    <button class="pill" id="swSubj">切換</button></div>
  <button class="cont" id="goSeq"><div class="ico">${IC.play}</div><div><h3>${S.pos[key]?"繼續練習":"開始練習"}</h3><p>第 ${p+1} 題・共 ${qs.length} 題</p></div><div class="bar"><i style="width:${qs.length?((p+1)/qs.length*100).toFixed(1):0}%"></i></div></button>
  ${Notes.card("ds",si)}
  ${podCard(si)}
  <div class="sec">練習模式</div>
  <div class="card list">
    <button class="row" id="goYear"><div class="ico c-blue">${IC.folder}</div><div><h4>年度考卷</h4><p>${si<0?"每年 4 科、16 題":"每年 4 題，與考場一樣"}（民國 ${ys[ys.length-1]}–${ys[0]} 年）</p></div>${IC.chev}</button>
    <button class="row" id="goRand"><div class="ico c-pur">${IC.shuffle}</div><div><h4>隨機練習</h4><p>從${si<0?"全部科目":"本科"}隨機抽 10 題</p></div>${IC.chev}</button>
    <button class="row" id="goSearch"><div class="ico c-teal">${IC.search}</div><div><h4>關鍵字找題</h4><p>輸入法條、名詞，找出相關申論題</p></div>${IC.chev}</button>
  </div>
  <div class="sec">複習</div>
  <div class="card list">
    <button class="row ${nb?"":"dim"}" id="goBm"><div class="ico c-yel">${IC.bm}</div><div><h4>書籤複習</h4><p>${nb?`共 ${nb} 題`:"尚未標記任何題目"}</p></div>${IC.chev}</button>
    <button class="row ${na?"":"dim"}" id="goAns"><div class="ico c-org">${IC.note}</div><div><h4>我寫過的作答</h4><p>${na?`共 ${na} 題`:"還沒有寫過作答"}</p></div>${IC.chev}</button>
    <button class="row ${ni?"":"dim"}" id="goAI"><div class="ico c-pur">${IC.spark}</div><div><h4>看過的 AI 擬答</h4><p>${ni?`共 ${ni} 題`:"尚未看過 AI 擬答"}</p></div>${IC.chev}</button>
  </div>
  <div class="sec">練習進度</div>
  <div class="card prog">${(si<0?[0,1,2,3]:[si]).map(dsProg).join("")}</div>`;
  bindExamSeg();podBind(si);Notes.bind();Chg.bind();
  $("#swSubj").onclick=dsPickSubject;
  $("#goSeq").onclick=()=>start({ds:true,key,title:title,ids:qs.map(dsid),pos:p});
  $("#goYear").onclick=dsPickYear;
  $("#goRand").onclick=()=>start({ds:true,key:"ds-rand",title:"隨機練習",ids:shuffle(qs.map(dsid)).slice(0,10),fresh:true});
  $("#goSearch").onclick=dsSearch;
  const list=(o,k,t,msg)=>{const ids=dsFilt(o,si).sort((a,b)=>o[b].t?o[b].t-o[a].t:o[b]-o[a]);ids.length?start({ds:true,key:k,title:t,ids,fresh:true}):toast(msg)};
  $("#goBm").onclick=()=>list(S.dsBm,"ds-bm","書籤複習","在題目頁按右下角的書籤就能收藏題目");
  $("#goAns").onclick=()=>list(S.dsAns,"ds-ans","我寫過的作答","在題目下方的作答框寫下答案就會記在這裡");
  $("#goAI").onclick=()=>list(S.dsAI,"ds-ai","看過的 AI 擬答","在題目頁按右下角藍色 ✨ 就能看 AI 擬答");
}
function dsProg(i){
  const qs=dsQs(i),n=qs.length,d=qs.filter(q=>dsDone(dsid(q))).length,a=qs.filter(q=>(S.dsAns||{})[dsid(q)]).length;
  return `<div class="it"><div class="hd"><b>${esc(DS.subjects[i])}</b><span>已練習 ${d}/${n}・寫過作答 ${a} 題</span></div><div class="pbar"><i style="width:${n?d/n*100:0}%;background:#0f9d8a"></i></div></div>`;
}
function dsPickSubject(){
  sheet(`<h3>切換科目</h3>${[0,1,2,3,-1].map(i=>`<button class="sbtn ${S.dsSubj===i?"on":""}" data-i="${i}"><div class="ico ${i<0?"c-red":SICON[i]}" style="width:40px;height:40px;border-radius:12px">${i<0?IC.shuffle:IC.book}</div><div>${i<0?"全部科目":esc(DS.subjects[i])}<small>${dsQs(i).length} 題</small></div></button>`).join("")}`,(el,close)=>{
    el.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{S.dsSubj=+b.dataset.i;save();close();renderHome()});
  });
}
function dsPickYear(){
  const si=S.dsSubj,ys=dsYears();
  sheet(`<h3>年度考卷</h3><div class="about" style="margin-bottom:12px">每科考試時間 1 小時 30 分、4 題各 25 分。</div>${ys.map(y=>{const qs=dsQs(si).filter(q=>q[0]===y),d=qs.filter(q=>dsDone(dsid(q))).length;
    return `<button class="sbtn" data-y="${y}"><div class="ico c-blue" style="width:40px;height:40px;border-radius:12px">${IC.folder}</div><div>${y} 年${si<0?"（4 科）":""}<small>${qs.length} 題${d?`・已練習 ${d}`:""}${aiCount(qs.map(dsid),"擬答")}</small></div><span class="r">${d===qs.length?"✓ 完成":""}</span></button>`}).join("")}`,(el,close)=>{
    el.querySelectorAll("[data-y]").forEach(b=>b.onclick=()=>{const y=+b.dataset.y;close();
      start({ds:true,key:"ds-y"+y+"-"+si,title:`${y} 年${si<0?"":"・"+DSSHORT[si]}`,ids:dsQs(si).filter(q=>q[0]===y).map(dsid)})});
  });
}
function dsSearch(){
  sheet(`<h3>關鍵字找題</h3><input class="search" id="kw" placeholder="例如：時效取得、共有物分割、土地增值稅" enterkeyhint="search"><div id="kwres" class="empty">輸入兩個字以上開始搜尋</div>`,(el,close)=>{
    const inp=el.querySelector("#kw"),res=el.querySelector("#kwres");let found=[];
    setTimeout(()=>inp.focus(),250);
    inp.oninput=()=>{const k=inp.value.trim();if(k.length<2){res.className="empty";res.innerHTML="輸入兩個字以上開始搜尋";return}
      found=dsQs(S.dsSubj).filter(q=>q[3].includes(k));
      res.className="";res.innerHTML=found.length?`<button class="btn pri" id="kwgo" style="margin-bottom:12px">練習這 ${found.length} 題</button>`+found.slice(0,30).map((q,i)=>`<button class="sbtn" data-i="${i}"><div style="min-width:0"><span style="font-size:15px">${esc(q[3].slice(0,60))}${q[3].length>60?"…":""}</span><small>${q[0]} 年・${DSSHORT[q[1]]}・第 ${q[2]} 題${SAVED.has(dsid(q))?'・<span style="color:#6a3fd1">✨ 已有 AI 擬答</span>':""}</small></div></button>`).join(""):`<div class="empty">找不到「${esc(k)}」</div>`;
      const go=i=>{close();start({ds:true,key:"ds-kw",title:"搜尋：「"+k+"」",ids:found.map(dsid),pos:i,fresh:true})};
      res.querySelector("#kwgo")&&(res.querySelector("#kwgo").onclick=()=>go(0));
      res.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>go(+b.dataset.i));
    };
  });
}
function dsRenderQ(){
  if(!DS){$("#quiz").innerHTML=`<div class="empty" style="padding-top:80px">題庫載入中…</div>`;loadDS().then(renderQ,()=>toast("題庫載入失敗"));return}
  const id=cur.ids[cur.pos],q=DBY[id],n=cur.ids.length,ans=(S.dsAns||{})[id],seen=(S.dsAI||{})[id];
  const qtxt=esc(q[3]).replace(/^([⑴⑵⑶⑷])/gm,'<span style="color:var(--pri);font-weight:700">$1</span>');
  $("#quiz").innerHTML=`
  <div class="qtop"><div class="qnav">
    <button class="cbtn" id="qb" aria-label="返回">${IC.back}</button><div class="sp"></div>
    <button class="cbtn" id="qf" aria-label="字體大小">大<small style="font-size:11px">小</small></button>
    <a class="cbtn" aria-label="原卷" href="${DS.pdf[q[0]+"-"+q[1]]||"#"}" target="_blank" rel="noopener" style="color:inherit">${IC.doc}</a>
  </div><div class="qbar"><i style="width:${(cur.pos+1)/n*100}%"></i></div></div>
  <div class="qbody" id="qbody">
    <div class="qmeta"><span class="chip" style="background:#e3f5f1;color:#0f7f70">申論</span><span>${q[0]} 年・地政士・${DSSHORT[q[1]]}・第 ${q[2]} 題</span><span class="cchip">${q[4]} 分</span><span id="qai">${aiChip(id)}</span></div>
    <p class="qtext">${qtxt}</p>
    ${Chg.now(id)}
    <div style="display:flex;justify-content:space-between;align-items:baseline;margin:6px 2px 8px"><b style="font-size:16px">我的作答</b><span id="dsSv" style="font-size:13px;color:var(--sub)">${ans?"已儲存・"+fmtT(ans.t):"寫完會自動儲存"}</span></div>
    <textarea id="dsA" placeholder="先列答題架構或寫下重點，再按右下角 ✨ 對照 AI 擬答" style="min-height:200px;font-size:var(--fs);line-height:1.6">${esc(ans?ans.v:"")}</textarea>
    <button class="btn pri" id="dsAI" style="width:100%;margin-top:12px">${IC.spark.replace('<svg','<svg style="width:18px;height:18px;vertical-align:-3px;margin-right:6px"')}${dsBtnText(id)}</button>
  </div>
  <div class="fab">
    <button class="ai ${SAVED.has(id)?"has":""}" id="fa" aria-label="AI 擬答">${IC.spark}</button>
    <button id="fbm" aria-label="書籤" class="${S.dsBm[id]?"on":""}">${IC.bm}</button>
  </div>
  <div class="qfoot">
    <button class="nav" id="qprev" ${cur.pos?"":"disabled"}>${IC.left}上一題</button>
    <button class="pos" id="qpos"><b>${cur.pos+1}</b> / ${n} ${IC.down}</button>
    <button class="nav" id="qnext" ${cur.pos<n-1?"":"disabled"}>下一題${IC.right}</button>
  </div>`;
  $("#qb").onclick=leaveQuiz;
  $("#qf").onclick=()=>{const L=[17,20,23,26];S.fs=L[(L.indexOf(S.fs)+1)%L.length]||20;applyFs();save();toast("字體："+["小","中","大","特大"][L.indexOf(S.fs)])};
  $("#qprev").onclick=()=>go(-1);$("#qnext").onclick=()=>go(1);$("#qpos").onclick=cardSheet;
  $("#fbm").onclick=()=>{if(S.dsBm[id])delete S.dsBm[id];else S.dsBm[id]=Date.now();save();$("#fbm").classList.toggle("on",!!S.dsBm[id]);toast(S.dsBm[id]?"已加入書籤":"已移除書籤")};
  $("#fa").onclick=$("#dsAI").onclick=()=>dsAiSheet(q);Chg.bindQ();
  const ta=$("#dsA");let t;
  const store=()=>{const v=ta.value.trim();if(v)S.dsAns[id]={v:ta.value,t:Date.now()};else delete S.dsAns[id];save();const e=$("#dsSv");e&&(e.textContent=v?"已儲存・"+fmtT(Date.now()):"寫完會自動儲存")};
  ta.oninput=()=>{clearTimeout(t);t=setTimeout(store,600)};ta.onblur=()=>{clearTimeout(t);store()};
  S.pos[cur.key]=cur.pos;save();
}
function dsCache(){try{return JSON.parse(localStorage.getItem("rea_dsai")||"{}")}catch(e){return{}}}
function dsAiSheet(q){
  const id=dsid(q),mine=(S.dsAns||{})[id];
  const u="https://claude.ai/new?q="+encodeURIComponent(`請用繁體中文（台灣用語）為這題台灣地政士普考申論題寫一份參考擬答（${q[0]} 年「${DS.subjects[q[1]]}」第 ${q[2]} 題），先列答題架構，再分段作答並引用相關法條。\n\n${q[3]}`+(mine?`\n\n以下是我的作答，請一併指出遺漏與錯誤：\n${mine.v}`:""));
  sheet(`<h3>✨ AI 參考擬答</h3>${mine?"":`<div class="about" style="margin-bottom:10px">建議先在作答框寫下自己的答案或架構，再對照擬答。</div>`}${Chg.now(id,1)}<div id="aiOut" class="explain" style="margin-top:0;min-height:120px"></div><div class="about" style="font-size:13px;margin-top:8px">考選部不公布申論題答案，本擬答由 Gemini 產生，僅供參考；法條以全國法規資料庫為準。</div><div class="btns"><button class="btn" id="aiRe">重新產生</button><a class="btn" href="${u}" target="_blank" rel="noopener">${mine?"請 Claude 批改":"改問 Claude"}</a></div>`,(el,close)=>{
    const out=el.querySelector("#aiOut");let shown=false;
    const ok=txt=>{out.innerHTML=md(txt);S.dsAI[id]=Date.now();save();shown=true;const b=$("#dsAI");b&&(b.lastChild.textContent="再看一次 AI 參考擬答");markSaved(id)};
    const run=async force=>{
      const c=dsCache();shown=false;
      if(c[id]&&!force)return ok(c[id]);
      let n=0;out.innerHTML=`<span id="aiw">Gemini 正在撰寫擬答…</span>`;
      const tm=setInterval(()=>{n++;const w=el.querySelector("#aiw");w&&(w.textContent=`Gemini 正在撰寫擬答…已等 ${n} 秒（通常 20–50 秒）`)},1000);
      try{
        const r=await fetch("/api/explain?id="+id+(force?"&r="+Date.now():""));
        const d=await r.json().catch(()=>({}));
        if(!r.ok||!d.text)throw Object.assign(new Error(d.error||""),{status:r.status});
        const c2=dsCache();c2[id]=d.text;try{localStorage.setItem("rea_dsai",JSON.stringify(c2))}catch(e){}
        ok(d.text);
      }catch(e){
        out.innerHTML=`<span style="color:var(--bad)">${e.status===429?"Gemini 免費額度暫時用完了，請稍後再試，或按「改問 Claude」。":e.status===503?"Gemini 目前太忙，請過一下再按「重新產生」。":"擬答產生失敗，請按「重新產生」再試一次。"}</span>`;
      }finally{clearInterval(tm)}
    };
    el.querySelector("#aiRe").onclick=()=>{
      if(!shown)return run(false);
      confirmSheet("確定要重新產生？","這題的 AI 擬答是所有使用者共用的。重新產生會請 Gemini 重寫一份，<b>取代目前大家看到的版本</b>，舊的擬答無法復原。<br><br>建議只在目前的擬答明顯有錯時使用。約需 20–50 秒。",()=>run(true));
    };
    run(false);
  });
}
function dsStats(){
  if(!DS){$("#stats").innerHTML=`<div class="ptitle">成績</div><div class="empty">題庫載入中…</div>`;loadDS().then(()=>{if(tab==="stats")renderStats()});return}
  const all=DS.q.map(dsid),d=all.filter(dsDone).length,a=dsFilt(S.dsAns,-1).length,i=dsFilt(S.dsAI,-1).length;
  $("#stats").innerHTML=`<div class="ptitle">成績・地政士</div>
  <div class="stats"><div class="stat"><b>${d}</b><span>已練習</span></div><div class="stat"><b>${a}</b><span>寫過作答</span></div><div class="stat"><b>${i}</b><span>看過擬答</span></div></div>
  <div class="sec">各科進度</div><div class="card prog" style="margin-bottom:22px">${[0,1,2,3].map(dsProg).join("")}</div>
  <div class="about" style="padding:0 4px">申論題沒有標準答案，不計算正確率。「已練習」是寫過作答或看過 AI 擬答的題目。</div>`;
}
if(S.exam==="ds")loadDS().catch(()=>{});
/* ---------- 全站已產生的 AI 解析標示 ---------- */
const SAVED=new Set();
(()=>{const st=document.createElement("style");st.textContent=`.aichip{display:inline-block;font-size:12px;font-weight:700;color:#6a3fd1;background:#f0eafd;border-radius:8px;padding:2px 8px;white-space:nowrap}.grid button{position:relative}.aidot{position:absolute;top:5px;right:5px;width:7px;height:7px;border-radius:50%;background:#7c4ddc}.fab .ai{position:relative}.fab .ai.has::after{content:"";position:absolute;top:3px;right:3px;width:11px;height:11px;border-radius:50%;background:#22b07d;border:2px solid #fff}`;document.head.appendChild(st)})();
function aiChip(id){return SAVED.has(id)?`<span class="aichip">✨ ${id[0]==="d"?"AI 擬答已產生":"AI 已解析"}</span>`:""}
function aiCount(ids,w){const n=ids.filter(i=>SAVED.has(i)).length;return n?`・<span style="color:#6a3fd1">AI ${w||"解析"} ${n}</span>`:""}
function dsBtnText(id){return (S.dsAI||{})[id]?"再看一次 AI 參考擬答":SAVED.has(id)?"看 AI 參考擬答（已產生）":"產生 AI 參考擬答（約 20–50 秒）"}
function markSaved(id){SAVED.add(id);refreshMarks()}
function refreshMarks(){
  if(cur&&!$("#quiz").classList.contains("hide")){const id=cur.ids[cur.pos],e=$("#qai");e&&(e.innerHTML=aiChip(id));const f=$("#fa");f&&f.classList.toggle("has",SAVED.has(id));
    const b=$("#dsAI");b&&(b.lastChild.textContent=dsBtnText(id))}
  else if(tab==="home"&&!$("#home").classList.contains("hide"))renderHome();
}
fetch("/api/saved").then(r=>r.ok?r.json():null).then(d=>{if(d&&d.ids){d.ids.forEach(i=>SAVED.add(i));refreshMarks()}}).catch(()=>{});

/* ---------- 地政士 Podcast：申論題雙人講解，依序播放 ---------- */
const POD={d:null,loading:null,a:null,i:-1,st:null,lastSave:0};
const PODIC={
 head:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="5" height="7" rx="2" fill="currentColor"/><rect x="16" y="14" width="5" height="7" rx="2" fill="currentColor"/></svg>',
 pause:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4.5" width="4.2" height="15" rx="1.3"/><rect x="13.8" y="4.5" width="4.2" height="15" rx="1.3"/></svg>',
 back15:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/><text x="12" y="15.6" font-size="7.5" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">15</text></svg>',
 fwd15:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v4h-4"/><text x="12" y="15.6" font-size="7.5" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">15</text></svg>',
 next:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 5.2v13.6a1 1 0 0 0 1.5.86L16 13.5V18a1 1 0 0 0 2 0V6a1 1 0 0 0-2 0v4.5L6.5 4.34A1 1 0 0 0 5 5.2z"/></svg>',
 prev:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 5.2v13.6a1 1 0 0 1-1.5.86L8 13.5V18a1 1 0 0 1-2 0V6a1 1 0 0 1 2 0v4.5l9.5-6.16A1 1 0 0 1 19 5.2z"/></svg>',
 list:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.3" fill="currentColor"/><circle cx="4.5" cy="12" r="1.3" fill="currentColor"/><circle cx="4.5" cy="18" r="1.3" fill="currentColor"/></svg>'
};
const PODSPD=[1,1.25,1.5,1.75,2,0.8];
function podSt(){if(POD.st)return POD.st;let s=null;try{s=JSON.parse(localStorage.getItem("rea_pod"))}catch(e){}return POD.st=Object.assign({i:0,t:{},done:{},rate:1,on:false},s||{})}
function podSave(){try{localStorage.setItem("rea_pod",JSON.stringify(POD.st))}catch(e){}}
function podLoad(){
  if(POD.d)return Promise.resolve(POD.d);
  return POD.loading||(POD.loading=fetch((ME||"")+"ds/podcast.json").then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{POD.d=d;return d}).catch(e=>{POD.loading=null;throw e}));
}
function podT(s){s=Math.max(0,Math.floor(s||0));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return (h?h+":"+String(m).padStart(2,"0"):m)+":"+String(x).padStart(2,"0")}
function podMin(s){return Math.round(s/60)+" 分"}
function podEp(i){const e=POD.d.eps[i];return e&&{s:e[0],n:e[1],t:e[2],f:e[3],d:e[4]}}
// 音檔放 GitHub 的 ds-podcast-civil／land／reg／tax 分支，bases 依科目序固定指向各分支的 commit
function podSrc(e){return POD.d.bases[e.s]+e.f}
function podShort(si){return ["民法","土地法規","土地登記","土地稅"][si]||""}
function podIdx(si){return POD.d.eps.map((e,i)=>e[0]===si?i:-1).filter(i=>i>=0)}
/* 首頁卡片 */
function podCard(si){
  if(!POD.d){podLoad().then(()=>{if(S.exam==="ds"&&tab==="home"&&$("#quiz").classList.contains("hide"))renderHome()},()=>{});
    return `<div class="sec">Podcast 申論題講解</div><div class="card list"><div class="row"><div class="ico c-teal">${PODIC.head}</div><div><h4>載入集數中…</h4><p>雙人對談講解歷屆申論題</p></div></div></div>`}
  const st=podSt(),eps=POD.d.eps,all=eps.length,tot=eps.reduce((a,e)=>a+e[4],0);
  const i=Math.min(st.i||0,all-1),e=podEp(i),pos=st.t[e.f]||0,nd=eps.filter(x=>st.done[x[3]]).length;
  const playing=POD.a&&!POD.a.paused;
  const mine=si>=0?podIdx(si):[];
  return `<div class="sec" style="display:flex;justify-content:space-between"><span>Podcast 申論題講解</span><span style="font-weight:500">${all} 集・約 ${(tot/3600).toFixed(1)} 小時</span></div>
  <div class="card list">
    <button class="row" id="podGo"><div class="ico" style="background:#0f9d8a">${playing?PODIC.pause:IC.play}</div><div style="min-width:0"><h4>${playing?"暫停播放":(st.on||pos||nd)?"繼續依序播放":"依序播放全部"}</h4><p>${podShort(e.s)}第 ${e.n} 集・${esc(e.t)}${pos>5?`・聽到 ${podT(pos)}`:""}</p>${Chg.has(e.s+"-"+e.n)?`<p style="color:#a5302c">有修法：${esc(Chg.tip(e.s+"-"+e.n))}</p>`:""}</div>${IC.chev}</button>
    ${si>=0?`<button class="row" id="podSubj"><div class="ico c-teal">${PODIC.head}</div><div><h4>從本科第 1 集播放</h4><p>${esc(POD.d.subjects[si])}・${mine.length} 集，播完自動接下一科</p></div>${IC.chev}</button>`:""}
    <button class="row" id="podList"><div class="ico c-blue">${PODIC.list}</div><div><h4>集數清單</h4><p>已聽完 ${nd}／${all} 集・點任一集從那裡開始依序播放</p></div>${IC.chev}</button>
  </div>`;
}
function podBind(si){
  const g=$("#podGo");if(!g)return;
  g.onclick=()=>{if(POD.a&&!POD.a.paused){POD.a.pause();return}podPlay(Math.min(podSt().i||0,POD.d.eps.length-1))};
  const s=$("#podSubj");s&&(s.onclick=()=>{const i=podIdx(si)[0];podSt().t[podEp(i).f]=0;podPlay(i)});
  $("#podList").onclick=podListSheet;
}
function podListSheet(){
  podLoad().then(()=>{
    const st=podSt(),cur=POD.a&&POD.i>=0?POD.i:st.i;
    const html=POD.d.subjects.map((nm,si)=>`<div class="sec" style="margin-top:14px">${esc(nm)}</div><div class="card list" style="box-shadow:none;background:#f6f8fb">${podIdx(si).map(i=>{const e=podEp(i),p=st.t[e.f]||0,dn=st.done[e.f];
      return `<button class="row" data-p="${i}" style="${i===cur?"background:#e6f4f1;border-radius:16px":""}"><div style="flex:none;width:30px;text-align:center;font-weight:800;color:${i===cur?"#0f9d8a":"var(--sub)"}">${e.n}</div><div style="min-width:0"><h4 style="font-size:16px">${esc(e.t)}</h4><p>${podMin(e.d)}${Chg.has(e.s+"-"+e.n)?`・<b class="chb">有修法</b>`:""}${dn?"・✓ 已聽完":p>5?`・聽到 ${podT(p)}`:""}${i===cur?"・目前這集":""}${Chg.has(e.s+"-"+e.n)?`<p style="color:#a5302c">${esc(Chg.tip(e.s+"-"+e.n))}</p>`:""}</div></button>`}).join("")}</div>`).join("");
    sheet(`<h3>Podcast 集數清單</h3><div class="about">點一集就從那裡開始，播完自動接下一集。${esc(POD.d.note||"")}</div>${html}<div style="height:8px"></div>`,(el,close)=>{
      el.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{close();podPlay(+b.dataset.p)});
      const c=el.querySelector(`[data-p="${cur}"]`);c&&setTimeout(()=>c.scrollIntoView({block:"center"}),250);
    });
  },()=>toast("Podcast 清單載入失敗，請檢查網路"));
}
/* 播放 */
function podAudio(){
  if(POD.a)return POD.a;
  const a=POD.a=new Audio();a.preload="auto";
  a.addEventListener("timeupdate",()=>{podUI();const now=Date.now();if(now-POD.lastSave>4000){POD.lastSave=now;podRemember()}});
  a.addEventListener("play",()=>{Voice.pause();media();podUI();podHomeRefresh();if(navigator.mediaSession)navigator.mediaSession.playbackState="playing"});
  a.addEventListener("pause",()=>{podRemember();podUI();podHomeRefresh();if(navigator.mediaSession)navigator.mediaSession.playbackState="paused"});
  a.addEventListener("loadedmetadata",()=>{const e=podEp(POD.i),p=podSt().t[e.f]||0;if(p>3&&p<a.duration-5)a.currentTime=p;a.playbackRate=podSt().rate||1;podUI()});
  a.addEventListener("ended",()=>{const st=podSt(),e=podEp(POD.i);st.done[e.f]=1;st.t[e.f]=0;podSave();
    if(POD.i+1<POD.d.eps.length){st.t[podEp(POD.i+1).f]=st.done[podEp(POD.i+1).f]?0:(st.t[podEp(POD.i+1).f]||0);podPlay(POD.i+1)}
    else{st.i=0;st.on=false;podSave();podUI();podHomeRefresh();toast("全部集數都播完了")}});
  a.addEventListener("error",()=>{if(POD.i>=0)toast("音檔載入失敗，請檢查網路")});
  const media=()=>{if(!navigator.mediaSession)return;const ms=navigator.mediaSession,h=(k,f)=>{try{ms.setActionHandler(k,f)}catch(e){}};
    h("play",()=>a.play());h("pause",()=>a.pause());
    h("seekbackward",()=>podSeek(-15));h("seekforward",()=>podSeek(15));
    h("previoustrack",()=>podPrev());h("nexttrack",()=>podNext());
    h("seekto",d=>{if(d&&d.seekTime!=null)a.currentTime=d.seekTime});
    const e=podEp(POD.i);if(e&&window.MediaMetadata)ms.metadata=podMeta(e)};
  return a;
}
function podRemember(){if(!POD.a||POD.i<0)return;const st=podSt(),e=podEp(POD.i),t=POD.a.currentTime||0;st.i=POD.i;st.t[e.f]=(POD.a.duration&&t>POD.a.duration-8)?0:t;if(POD.a.duration&&t>POD.a.duration-8)st.done[e.f]=1;podSave()}
function podPlay(i){
  podLoad().then(()=>{
    const a=podAudio(),e=podEp(i);if(!e)return;
    if(POD.i!==i||!a.src){POD.i=i;a.src=podSrc(e)}
    const st=podSt();st.i=i;st.on=true;podSave();
    if(navigator.mediaSession&&window.MediaMetadata)navigator.mediaSession.metadata=podMeta(e);
    a.playbackRate=st.rate||1;
    const p=a.play();p&&p.catch(()=>toast("點一下播放鍵開始播放"));
    podUI(true);podHomeRefresh();
  },()=>toast("Podcast 清單載入失敗，請檢查網路"));
}
function podMeta(e){return new MediaMetadata({title:`第${e.n}集 ${e.t}`,artist:"國考考古通・地政士",album:POD.d.subjects[e.s]+" Podcast",artwork:[{src:"/apple-touch-icon.png",sizes:"180x180",type:"image/png"},{src:"/icon-192.png",sizes:"192x192",type:"image/png"}]})}
function podSeek(d){const a=POD.a;if(!a)return;a.currentTime=Math.max(0,Math.min((a.duration||1e9)-1,a.currentTime+d));podRemember()}
function podNext(){if(POD.i<0)return;if(POD.i+1<POD.d.eps.length){podRemember();podPlay(POD.i+1)}else toast("已經是最後一集")}
function podPrev(){if(POD.i<0)return;if(POD.a&&POD.a.currentTime>8){POD.a.currentTime=0;return}if(POD.i>0){podRemember();podSt().t[podEp(POD.i-1).f]=0;podPlay(POD.i-1)}else POD.a.currentTime=0}
function podStop(){if(POD.a){POD.a.pause();podRemember()}const st=podSt();st.on=false;podSave();POD.i=-1;if(POD.a){POD.a.removeAttribute("src");POD.a.load()}podUI();podHomeRefresh()}
function podHomeRefresh(){if(S.exam==="ds"&&tab==="home"&&!$("#home").classList.contains("hide")&&$("#podGo")){const y=window.scrollY;renderHome();window.scrollTo(0,y)}}
/* 迷你播放列（主畫面三個分頁時顯示，答題中隱藏但聲音照常播放） */
function podBar(){
  let b=$("#podBar");if(b)return b;
  b=document.createElement("div");b.id="podBar";b.className="podbar hide";
  b.innerHTML=`<div class="pbt" id="pbT"><b></b><span></span></div><button class="pbx" id="pbX" aria-label="關閉">✕</button>
  <input type="range" id="pbR" min="0" max="1000" value="0" aria-label="播放進度"><div class="pbm"><span id="pbC">0:00</span><span id="pbD">0:00</span></div>
  <div class="pbc"><button id="pbSp" class="pbs">1×</button><button id="pbPv" aria-label="上一集">${PODIC.prev}</button><button id="pbB" aria-label="倒退 15 秒">${PODIC.back15}</button><button id="pbP" class="pbp" aria-label="播放">${IC.play}</button><button id="pbF" aria-label="快轉 15 秒">${PODIC.fwd15}</button><button id="pbN" aria-label="下一集">${PODIC.next}</button><button id="pbL" aria-label="集數清單">${PODIC.list}</button></div>`;
  document.body.appendChild(b);
  $("#pbP").onclick=()=>{const a=POD.a;if(!a||POD.i<0)return podPlay(podSt().i||0);a.paused?a.play().catch(()=>{}):a.pause()};
  $("#pbB").onclick=()=>podSeek(-15);$("#pbF").onclick=()=>podSeek(15);
  $("#pbN").onclick=podNext;$("#pbPv").onclick=podPrev;$("#pbL").onclick=podListSheet;$("#pbT").onclick=podListSheet;
  $("#pbX").onclick=podStop;
  $("#pbSp").onclick=()=>{const st=podSt(),k=(PODSPD.indexOf(st.rate||1)+1)%PODSPD.length;st.rate=PODSPD[k];podSave();if(POD.a)POD.a.playbackRate=st.rate;podUI();toast("播放速度 "+st.rate+"×")};
  const r=$("#pbR");let drag=false;
  r.addEventListener("input",()=>{drag=true;const a=POD.a;if(a&&a.duration)$("#pbC").textContent=podT(r.value/1000*a.duration)});
  r.addEventListener("change",()=>{drag=false;const a=POD.a;if(a&&a.duration){a.currentTime=r.value/1000*a.duration;podRemember()}});
  b._drag=()=>drag;
  new MutationObserver(()=>podUI()).observe($("#tabbar"),{attributes:true,attributeFilter:["class"]});
  return b;
}
function podUI(){
  const b=podBar(),on=POD.i>=0&&POD.d,show=on&&(!$("#tabbar").classList.contains("hide")||!$("#notes").classList.contains("hide"));
  b.classList.toggle("hide",!show);document.body.classList.toggle("podon",!!show);
  if(!on)return;
  const a=POD.a,e=podEp(POD.i),d=(a&&a.duration)||e.d,c=(a&&a.currentTime)||0;
  b.querySelector("#pbT b").textContent=`${podShort(e.s)}第 ${e.n} 集`;b.querySelector("#pbT span").textContent=e.t;
  if(!b._drag())$("#pbR").value=d?Math.round(c/d*1000):0;
  if(!b._drag())$("#pbC").textContent=podT(c);$("#pbD").textContent=podT(d);
  $("#pbP").innerHTML=a&&!a.paused?PODIC.pause:IC.play;
  $("#pbSp").textContent=(podSt().rate||1)+"×";
}
(()=>{const st=document.createElement("style");st.textContent=`.podbar{position:fixed;left:50%;transform:translateX(-50%);width:calc(100% - 24px);max-width:616px;bottom:calc(84px + var(--safe-b));z-index:19;background:rgba(255,255,255,.97);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-radius:22px;box-shadow:0 6px 24px rgba(20,30,60,.16);padding:10px 14px 8px;border:1px solid #d7ece8}
.podbar.hide{display:none}.podbar .pbt{display:flex;gap:8px;align-items:baseline;padding-right:30px;white-space:nowrap;overflow:hidden;cursor:pointer}.podbar .pbt b{color:#0f9d8a;font-size:14px;flex:none}.podbar .pbt span{font-size:14px;font-weight:600;overflow:hidden;text-overflow:ellipsis}
.podbar .pbx{position:absolute;top:6px;right:8px;width:30px;height:30px;border-radius:50%;color:var(--sub);font-size:15px}
.podbar input[type=range]{width:100%;margin:6px 0 0;accent-color:#0f9d8a;height:22px}.podbar .pbm{display:flex;justify-content:space-between;font-size:12px;color:var(--sub);margin-top:-2px;font-variant-numeric:tabular-nums}
.podbar .pbc{display:flex;align-items:center;justify-content:space-between;margin-top:2px}.podbar .pbc button{width:40px;height:40px;display:grid;place-items:center;color:var(--ink);border-radius:50%}.podbar .pbc button svg{width:24px;height:24px}
.podbar .pbc .pbp{width:48px;height:48px;background:#0f9d8a;color:#fff}.podbar .pbc .pbp svg{width:24px;height:24px}.podbar .pbc .pbs{width:auto;min-width:44px;padding:0 8px;border-radius:999px;background:#e6f4f1;color:#0f9d8a;font-weight:800;font-size:14px;height:32px}
body.podon .view{padding-bottom:calc(250px + var(--safe-b))}`;document.head.appendChild(st)})();
/* 重新開啟 App：保留上次這一集與位置，顯示迷你播放列（不自動播放） */
(()=>{const st=podSt();if(st.on)podLoad().then(()=>{if(POD.i<0){POD.i=Math.min(st.i||0,POD.d.eps.length-1);const a=podAudio();a.preload="metadata";a.src=podSrc(podEp(POD.i));podUI()}}).catch(()=>{})})();

/* ---------- 經紀人語音課程：40 堂考點對談（逐句稿、課後題）。音檔在 podcast-audio-1～3 分支 ---------- */
// jsDelivr 每個 commit 上限 50 MB，所以分三個分支（podcast-audio-1～3），網址固定指向各分支的 commit
const VREF=["87d9bb2b54079e8b39e98003190c03a953f47079", "d51ab3f181cd0941111a06723407bd6eded619b9", "01d33a724b91ac20c1f64e9507a60e0393d9901f"];
const vsrc=k=>{const n=(k[0]==="B"?22:0)+ +k.slice(1);return `https://cdn.jsdelivr.net/gh/yellowmangoman/exam@${VREF[n<=14?0:n<=27?1:2]}/${k}.mp3`};
$("#tabbar").insertAdjacentHTML("beforebegin",`<!-- 語音課程 -->
<section id="voice" class="hide">
  <div class="vp"><div class="in">
    <div class="vh"><button id="v-back" aria-label="返回">‹</button>語音課程</div>
    <div class="vt" id="v-t">載入中…</div>
    <input id="v-sk" type="range" min="0" max="100" value="0" step="1" aria-label="播放位置">
    <div class="vtm"><span id="v-a">0:00</span><span id="v-b">0:00</span></div>
    <div class="vc"><button id="v-pv">上一堂</button><button id="v-bk" aria-label="倒退 15 秒">−15</button><button id="v-pl" aria-label="播放"></button><button id="v-fw" aria-label="快轉 15 秒">+15</button><button id="v-nx">下一堂</button><button id="v-sp" aria-label="播放速度">1 倍</button></div>
    <div id="v-msg" role="status"></div>
  </div></div>
  <div class="vtabs" id="v-tb" role="tablist" aria-label="內容"><button role="tab" data-v="ls">課程</button><button role="tab" data-v="tx">逐句稿</button><button role="tab" data-v="qs">課後題</button></div>
  <div class="vbody">
    <div id="v-chg" class="hide"></div>
    <div id="v-p-ls"><div class="vfl" id="v-fl" role="group" aria-label="科目"></div><p class="vn" id="v-sm"></p><div class="card list" id="v-ls"></div>
      <p class="vn">講稿由 AI 依歷屆試題與 2026 年 12 月的現行法條編寫，語音由電腦合成，個別字可能唸錯，以逐句稿為準。僅供備考參考，法規以全國法規資料庫為準。</p></div>
    <div id="v-p-tx" class="hide"><p class="vn">點任一句，從那裡開始播。</p><div id="v-tx"></div></div>
    <div id="v-p-qs" class="hide"><div id="v-qs"></div></div>
  </div>
  <audio id="v-au" preload="metadata"></audio>
</section>`);
const VKEY="rea_voice";let VBACK="";
const Voice=(()=>{
  const g=i=>document.getElementById("v-"+i),au=g("au");
  const PLAY=IC.play,PAUSE='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';
  const f=s=>{s=Math.max(0,s|0);return (s/60|0)+":"+String(s%60).padStart(2,"0")};
  const init=()=>{let o={};try{o=JSON.parse(localStorage.getItem(VKEY))||{}}catch(e){}return Object.assign({i:0,t:{},d:{},r:1,s:""},o)};
  let V=init(),E=null,busy=null,i=0,want=0,ln=-1,blob=null,drag=false,last=0;
  const keep=()=>{try{localStorage.setItem(VKEY,JSON.stringify(V))}catch(e){}};
  const e=()=>E[i],say=m=>g("msg").textContent=m||"";
  const inS=x=>!V.s||x.s===V.s,nxt=(k,d)=>{for(k+=d;E[k]&&!inS(E[k]);k+=d);return E[k]?k:-1};
  g("back").innerHTML=IC.back;g("pl").innerHTML=PLAY;
  function tabTo(v){for(const b of g("tb").children){const on=b.dataset.v===v;b.setAttribute("aria-selected",on);g("p-"+b.dataset.v).classList.toggle("hide",!on)}}
  function list(){
    const SJ=[...new Set(E.map(x=>x.s))];if(!SJ.includes(V.s))V.s="";
    g("fl").innerHTML=["",...SJ].map(s=>`<button aria-pressed="${s===V.s}" data-s="${s}">${s||"全部"}</button>`).join("");
    const L=E.filter(inS),m=Math.round(L.reduce((a,x)=>a+x.d,0)/60);
    g("sm").textContent=`共 ${L.length} 堂，約 ${m>=60?(m/60|0)+" 小時 ":""}${m%60} 分鐘，已聽完 ${L.filter(x=>V.d[x.k]).length} 堂。播完會接著播${V.s?"同科目的":""}下一堂。`;
    g("ls").innerHTML=E.map((x,k)=>!inS(x)?"":`<button class="row vep ${k===i?"on":""}" data-k="${k}"><div class="ico c-blue">${x.k}</div><div><h4>${esc(x.t)}</h4><p>第 ${x.w} 週・${x.s}・${Math.round(x.d/60)} 分鐘${Chg.has(x.k)?`・<b class="chb">有修法</b>`:""}</p></div><span class="r">${V.d[x.k]?"已聽完":V.t[x.k]>5?"聽到 "+f(V.t[x.k]):""}</span></button>`).join("");
  }
  function pos(t){if(!drag)g("sk").value=t;g("a").textContent=f(t);let n=-1;for(let k=0;k<e().l.length;k++)if(e().l[k][2]<=t+.05)n=k;if(n!==ln){const T=g("tx").children;T[ln]&&T[ln].classList.remove("on");T[n]&&T[n].classList.add("on");ln=n}}
  function load(k,play,first){
    if(!first&&au.currentTime)V.t[e().k]=au.currentTime;
    i=k;V.i=k;ln=-1;if(blob){URL.revokeObjectURL(blob);blob=null}
    const x=e();g("t").textContent=x.k+"　"+x.t;g("b").textContent=f(x.d);g("sk").max=Math.floor(x.d);
    want=V.t[x.k]||0;if(want>x.d-5)want=0;
    g("tx").innerHTML=x.l.map((l,n)=>`<button class="${l[0]==="陳"?"c":""}" data-n="${n}"><b>${l[0]==="陳"?"陳老師":"小安"}</b><span>${esc(l[1])}</span></button>`).join("");
    g("qs").innerHTML=`<button class="btn pri" id="v-go" style="width:100%;margin-bottom:14px">開始練習這 ${x.q.length} 題</button>`+x.q.map(id=>{const q=BYID[id];return `<div class="card vq"><small class="vn">${q[0]} 年・${SHORT[q[1]]}・第 ${q[2]} 題</small><p>${esc(q[3])}</p></div>`}).join("");
    g("go").onclick=()=>{au.pause();start({key:"les-"+x.k,title:x.k+" 課後題",ids:x.q})};
    au.src=vsrc(x.k);au.playbackRate=au.defaultPlaybackRate=V.r;list();Chg.voice(x.k);pos(want);keep();
        if(play)play_();
  }
  function play_(){au.play().then(()=>say("")).catch(()=>say("音檔還沒載入，請再按一次播放。"))}
  async function seek(t,play){
    t=Math.max(0,Math.min(e().d-1,t));want=0;pos(t);
    if(!au.readyState){want=t;if(play)play_();return}
    const r=au.seekable,end=r.length?r.end(r.length-1):0;
    if(end>1&&end>=t-1){au.currentTime=t;if(play)play_();return}
    const k=i;say("載入音檔中…");
    try{const b=await (await fetch(vsrc(e().k))).blob();if(k!==i)return;blob=URL.createObjectURL(b);want=t;au.src=blob;au.playbackRate=V.r;say("");if(play)play_()}catch(x){say("音檔載入失敗，請檢查網路。")}
  }
  const by=d=>E&&seek((want||au.currentTime)+d,!au.paused),st=d=>{if(!E)return;const k=nxt(i,d);if(k>=0)load(k,!au.paused)};
  au.onloadedmetadata=()=>{if(want){const t=want;want=0;seek(t,!au.paused)}};
  au.ontimeupdate=()=>{if(want||!E)return;pos(au.currentTime);if(Math.abs(au.currentTime-last)>4){last=au.currentTime;V.t[e().k]=last;keep()}};
  au.onplay=()=>{if(POD.a&&!POD.a.paused)POD.a.pause();
    if(navigator.mediaSession&&window.MediaMetadata){const x=e();navigator.mediaSession.metadata=new MediaMetadata({title:x.k+" "+x.t,artist:"國考考古通・經紀人語音課程",artwork:[{src:"/icon-192.png",sizes:"192x192",type:"image/png"}]});
      for(const [a,h] of [["play",play_],["pause",()=>au.pause()],["previoustrack",()=>st(-1)],["nexttrack",()=>st(1)],["seekbackward",()=>by(-15)],["seekforward",()=>by(15)],["seekto",d=>{if(d&&d.seekTime!=null)seek(d.seekTime)}]])try{navigator.mediaSession.setActionHandler(a,h)}catch(x){}}
    g("pl").innerHTML=PAUSE;g("pl").setAttribute("aria-label","暫停")};
  au.onpause=()=>{g("pl").innerHTML=PLAY;g("pl").setAttribute("aria-label","播放");if(E&&au.currentTime){V.t[e().k]=au.currentTime;keep()}};
  au.onerror=()=>{if(E)say("音檔載入失敗，請檢查網路後重試。")};
  au.onended=()=>{V.d[e().k]=1;au.currentTime=0;V.t[e().k]=0;keep();const n=nxt(i,1);if(n>=0)load(n,true);else list()};
  g("pl").onclick=()=>{if(E)au.paused?play_():au.pause()};
  g("bk").onclick=()=>by(-15);g("fw").onclick=()=>by(15);g("pv").onclick=()=>st(-1);g("nx").onclick=()=>st(1);
  g("sk").oninput=()=>{drag=true;g("a").textContent=f(+g("sk").value)};g("sk").onchange=()=>{drag=false;if(E)seek(+g("sk").value,!au.paused)};
  const R=[1,1.25,1.5,1.75,2,.8],rs=()=>g("sp").textContent=V.r+" 倍";rs();
  g("sp").onclick=()=>{V.r=R[(R.indexOf(V.r)+1)%R.length];au.playbackRate=au.defaultPlaybackRate=V.r;rs();keep()};
  g("tb").onclick=v=>{const b=v.target.closest("[data-v]");if(b){tabTo(b.dataset.v);window.scrollTo(0,0)}};
  g("fl").onclick=v=>{const b=v.target.closest("[data-s]");if(b){V.s=b.dataset.s;keep();list()}};
  g("ls").onclick=v=>{const b=v.target.closest("[data-k]");if(b)+b.dataset.k===i?play_():load(+b.dataset.k,true)};
  g("tx").onclick=v=>{const b=v.target.closest("[data-n]");if(b)seek(e().l[+b.dataset.n][2],true)};
  g("back").onclick=()=>{if(VBACK){const b=VBACK;VBACK="";location.hash=b;return}tab="home";location.hash=""};
  tabTo("ls");
  return{
    show(){
      if(E){list();return}
      if(busy)return;
      busy=fetch(ME+"voice/lessons.json").then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{
        E=d;load(Math.min(V.i,E.length-1),false,true);
      }).catch(()=>{busy=null;E=null;g("t").textContent="課程載入失敗，請檢查網路後再打開一次。"});
    },
    open(k){const run=()=>{const n=E?E.findIndex(x=>x.k===k):-1;if(n>=0&&n!==i)load(n,false);tabTo("ls")};if(E)run();else{this.show();busy&&busy.then(run)}},
    mark(){if(E){list();Chg.voice(e().k)}},pause:()=>au.pause(),data:()=>V,done:()=>Object.keys(V.d).length,playing:()=>!au.paused,
    set(o){au.pause();E=null;busy=null;localStorage.removeItem(VKEY);if(o)localStorage.setItem(VKEY,JSON.stringify(o));V=init();rs()}
  };
})();

/* ---------- 文字講義：notes/notes.json（原稿與編譯工具在 tools/notes/）。已讀記在 S.nr，隨備份碼帶走 ---------- */
$("#tabbar").insertAdjacentHTML("beforebegin",`<section id="notes" class="hide"></section>`);
const Notes=(()=>{
  let D=null,busy=null,want="";
  const box=$("#notes"),rd=()=>S.nr||(S.nr={});
  const load=()=>D?Promise.resolve(D):busy||(busy=fetch(ME+"notes/notes.json").then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>D=d).catch(e=>{busy=null;throw e}));
  const names=e=>e==="ds"?["民法與信託法","土地法規","土地登記實務","土地稅法規"]:SUBJ;
  const N={rea:[11,9,11,9],ds:[7,9,7,8]},MK="一二三四五六七八九十";
  const inl=t=>esc(t).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/（((?:民法|土地法|[一-龥]{2,12}(?:法|條例|規則))?第 [^（）]{1,40}條[^（）]{0,24})）/g,'<span class="law">（$1）</span>');
  const find=k=>{for(const e of["rea","ds"])for(let s=0;s<4;s++){const c=D[e][s].c,i=c.findIndex(x=>x.k===k);if(i>=0)return{e,s,i,c:c[i],all:c}}return null};
  function body(b){
    const L=b.split("\n"),o=[];let i=0,qs=[];
    const run=p=>{const a=[];while(i<L.length&&p(L[i]))a.push(L[i++]);return a};
    while(i<L.length){const l=L[i],c=l[0];
      if(c==="~"){o.push(`<p class="lead">${inl(l.slice(1))}</p>`);i++}
      else if(l.startsWith("## ")){o.push(`<h3>${inl(l.slice(3))}</h3>`);i++}
      else if(l.startsWith("- "))o.push("<ul>"+run(x=>x.startsWith("- ")).map(x=>`<li>${inl(x.slice(2))}</li>`).join("")+"</ul>");
      else if(/^\d+\. /.test(l))o.push("<ol>"+run(x=>/^\d+\. /.test(x)).map(x=>`<li>${inl(x.replace(/^\d+\. /,""))}</li>`).join("")+"</ol>");
      else if(c==="|"){const R=run(x=>x[0]==="|").map(x=>x.slice(1,-1).split("|").map(y=>inl(y.trim())));
        o.push(`<div class="tw"><table><thead><tr>${R[0].map(x=>`<th>${x}</th>`).join("")}</tr></thead><tbody>${R.slice(1).map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`)}
      else if(c==="=")o.push(`<div class="bx eg"><b>例題</b>${run(x=>x[0]==="=").map(x=>`<p>${inl(x.slice(1))}</p>`).join("")}</div>`);
      else if(c==="!")o.push(`<div class="bx tr"><b>常考陷阱</b><ul>${run(x=>x[0]==="!").map(x=>`<li>${inl(x.slice(1))}</li>`).join("")}</ul></div>`);
      else if(c==="*")o.push(`<div class="bx mn"><b>口訣</b>${run(x=>x[0]==="*").map(x=>`<p>${inl(x.slice(1))}</p>`).join("")}</div>`);
      else if(c==="?"){qs=run(x=>x[0]==="?").map(x=>x.slice(1).split("||"));o.push(`<h3>自我檢查</h3><p class="hint">先自己答，再點開對答案。</p>`+qs.map(q=>`<details><summary>${inl(q[0])}</summary><p>${inl(q[1])}</p></details>`).join(""))}
      else if(!l)i++;
      else{o.push(`<p>${inl(l)}</p>`);i++}}
    return o.join("");
  }
  const top=(t,back)=>`<div class="nh"><button class="cbtn" id="nb" aria-label="返回">${IC.back}</button><b>${t}</b><button class="cbtn" id="nf" aria-label="字體大小">大<small style="font-size:11px">小</small></button></div>`;
  function bindTop(back){$("#nb").onclick=back;$("#nf").onclick=()=>{const a=[17,20,23,26];S.fs=a[(a.indexOf(S.fs)+1)%4]||20;applyFs();save();toast("字體："+["小","中","大","特大"][a.indexOf(S.fs)])}}
  function toc(){
    const e=S.exam==="ds"?"ds":"rea",nm=names(e),cs=e==="ds"?S.dsSubj:S.subj;
    let s=S.ns&&S.ns[e]!=null?S.ns[e]:Math.max(0,cs);const X=D[e][s],R=rd();
    box.innerHTML=top("文字講義")+`<div class="nb"><div class="vfl" role="group" aria-label="科目">${nm.map((n,i)=>`<button aria-pressed="${i===s}" data-s="${i}">${esc(e==="ds"?n:SHORT[i])}</button>`).join("")}</div>
      <div class="card nin"><b>這科怎麼讀</b><p>${inl(X.i)}</p></div>
      <p class="hint">${X.c.length} 章，已讀 ${X.c.filter(c=>R[c.k]).length} 章</p>
      <div class="card list">${X.c.map((c,i)=>`<button class="row" data-k="${c.k}"><div class="nno ${R[c.k]?"ok":""}">${R[c.k]?IC.check:i+1}</div><div style="min-width:0"><h4>${esc(c.t)}</h4><p>約 ${Math.max(2,Math.round(c.b.length/320))} 分鐘${R[c.k]?"・已讀":""}</p></div>${IC.chev}</button>`).join("")}</div>
      <p class="hint">講義由 AI 依歷屆試題與 2026 年 12 月 26 日查得的現行法條編寫，僅供備考參考，法規以全國法規資料庫為準。</p></div>`;
    bindTop(()=>{tab="home";location.hash=""});
    box.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{S.ns=S.ns||{};S.ns[e]=+b.dataset.s;save();toc();window.scrollTo(0,0)});
    box.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{location.hash="#n-"+b.dataset.k});
  }
  function read(k){
    const f=find(k);if(!f){location.replace("#n");return}
    const {e,s,i,c,all}=f,R=rd();S.ns=S.ns||{};S.ns[e]=s;S.nl=S.nl||{};S.nl[e]=k;save();
    const ids=e==="ds"?c.q:c.cat.flatMap(x=>{const [a,b]=x.split("-").map(Number);return QS.filter(q=>q[1]===a&&TAG&&TAG.t[qid(q)]===b).map(qid)});
    box.innerHTML=top(esc(e==="ds"?names(e)[s]:SHORT[s]))+`<article class="nb na"><small>第 ${i+1} 章，共 ${all.length} 章</small><h2>${esc(c.t)}</h2>${Chg.box(k)}${body(c.b)}
      <h3>接著練</h3><div class="card list">
      ${ids.length?`<button class="row" id="nq"><div class="ico c-blue">${IC.note}</div><div><h4>${e==="ds"?"本章申論題":"本章考古題"}</h4><p>${ids.length} 題，101–115 年</p></div>${IC.chev}</button>`:""}
      <button class="row" id="nv"><div class="ico c-teal">${PODIC.head}</div><div><h4>${e==="ds"?"聽本章 Podcast":"聽本章語音課"}</h4><p>${e==="ds"?`第 ${i+1} 集，雙人對談講解`:"第 "+k+" 堂，雙人對談"}</p></div>${IC.chev}</button></div>
      <button class="btn ${R[k]?"":"pri"}" id="nd" style="width:100%">${R[k]?"✓ 已讀，點一下取消":"標記為已讀"}</button>
      <div class="btns" style="margin-top:12px"><button class="btn" id="np" ${i?"":"disabled"}>上一章</button><button class="btn" id="nn" ${i<all.length-1?"":"disabled"}>下一章</button></div></article>`;
    bindTop(()=>{location.hash="#n"});
    const q=$("#nq");q&&(q.onclick=()=>e==="ds"?start({ds:true,key:"nt-"+k,title:c.t,ids}):start({key:"nt-"+k,title:c.t,ids}));
    $("#nv").onclick=()=>{if(e==="ds")podPlay(c.pod);else{VBACK="#n-"+k;Voice.open(k);location.hash="#v"}};
    Chg.bind();$("#nd").onclick=()=>{const on=!R[k];if(on)R[k]=Date.now();else delete R[k];save();const b=$("#nd");b.textContent=on?"✓ 已讀，點一下取消":"標記為已讀";b.classList.toggle("pri",!on)};
    $("#np").onclick=()=>{if(i)location.replace("#n-"+all[i-1].k)};$("#nn").onclick=()=>{if(i<all.length-1)location.replace("#n-"+all[i+1].k)};
  }
  return{
    show(k){want=k;const go=()=>{if(!/^#n(-|$)/.test(location.hash)||want!==k)return;k==="chg"?Chg.page():k?read(k):toc();window.scrollTo(0,0)};if(k==="chg"){go();return}
      if(D)return go();box.innerHTML=top("文字講義")+`<div class="empty">講義載入中…</div>`;bindTop(()=>{tab="home";location.hash=""});
      load().then(go,()=>{box.querySelector(".empty").textContent="講義載入失敗，請檢查網路後再打開一次。"})},
    card(e,si){const R=rd(),tot=N[e].reduce((a,b)=>a+b),nd=Object.keys(R).filter(k=>e==="ds"?/^\d/.test(k):/^[AB]/.test(k)).length,l=S.nl&&S.nl[e];
      return `<div class="sec">文字講義</div><div class="card list"><button class="row" id="goNotes"><div class="ico c-blue">${IC.book}</div><div><h4>系統教學講義</h4><p>${tot} 章，觀念、法條、例題、口訣${nd?`・已讀 ${nd} 章`:""}</p></div>${IC.chev}</button>${l?`<button class="row" id="goNoteL" data-k="${l}"><div class="ico c-teal">${IC.play}</div><div><h4>繼續上次那一章</h4><p>回到剛才讀的講義</p></div>${IC.chev}</button>`:""}</div>`},
    bind(){const a=$("#goNotes"),b=$("#goNoteL"),e=S.exam==="ds"?"ds":"rea",si=e==="ds"?S.dsSubj:S.subj;
      if(a)a.onclick=()=>{if(si>=0){S.ns=S.ns||{};S.ns[e]=si;save()}location.hash="#n"};if(b)b.onclick=()=>{location.hash="#n-"+b.dataset.k}}
  };
})();

/* ---------- 法規變動提醒：changes.json（由 tools/changes/build.py 產生）。首頁卡片、#n-chg 頁、講義章節、舊題提示 ---------- */
const Chg=(()=>{
  let D=null,bad=false,back="";
  const box=$("#notes"),day=864e5;
  const now=()=>{const d=new Date(Date.now()+8*36e5);return d.toISOString().slice(0,10)};
  const roc=d=>{const p=d.split("-");return `${p[0]-1911} 年`+(p[1]?` ${+p[1]} 月`:"")+(p[2]?` ${+p[2]} 日`:"")};
  const left=d=>Math.round((Date.parse(d)-Date.parse(now()))/day);
  const ex=()=>S.exam==="ds"?"ds":"rea";
  const inEx=(i,e)=>i.c.some(c=>e==="ds"?/^\d/.test(c):/^[AB]/.test(c))||i.q.some(q=>(q[0]==="d")===(e==="ds"));
  const soon=()=>D.items.filter(i=>i.st==="K"&&i.d.length===10&&i.d>now()).sort((a,b)=>a.d<b.d?-1:1);
  const old=()=>left(D.as_)<-90;
  const W=IC.warn;
  const fail=()=>`<button class="chgc" data-chg="1"><div class="ico">${W}</div><div><h3>考前要核對最新法規</h3><p>變動提醒沒有載入，點這裡重試</p></div>${IC.chev}</button>`;
  function card(e){
    if(!D)return bad?fail():"";
    const s=[...soon(),...D.items.filter(i=>i.st==="K"&&i.d.length===10&&i.d<=now()&&left(i.d)>-400).sort((p,q)=>p.d<q.d?1:-1)].filter(i=>inEx(i,e)),x=Object.entries(D.q).filter(([k])=>(k[0]==="d")===(e==="ds")).length;
    return `<button class="chgc" data-chg="1"><div class="ico">${W}</div><div><h3>法規變動提醒，考前必看</h3>${s.slice(0,2).map(i=>`<p><b>${roc(i.d).replace(/^\d+ 年 /,"")}起</b>　${esc(i.t)}</p>`).join("")}<p>${x} 題舊題的規定已經改了，題目裡有標示</p>${old()?`<p><b>距離上次核對超過 90 天，請先查最新法規</b></p>`:""}</div>${IC.chev}</button>`}
  function item(i,e){
    const n=i.q.filter(q=>(q[0]==="d")===(e==="ds")),ch=i.c.filter(c=>e==="ds"?/^\d/.test(c):/^[AB]/.test(c)),l=i.d&&i.d.length===10?left(i.d):-1;
    return `<section class="chi ${i.st==="D"?"dr":l>0?"sn":""}"><small>${i.st==="D"?"草案，日期未定":i.st==="O"?"":roc(i.d)+(l>0?` 施行，還有 ${l} 天`:" 起")}</small><h3>${esc(i.t)}</h3>
      ${i.old?`<p class="o"><b>${i.st==="D"?"現在":"舊的"}</b><span>${esc(i.old.replace(/^現行：/,""))}</span></p>`:""}${i.new?`<p class="n"><b>${i.st==="D"?"草案":"新的"}</b><span>${esc(i.new.replace(/^草案：/,""))}</span></p>`:""}
      ${i.how?`<p class="h">${esc(i.how)}</p>`:""}${i.law?`<p class="l">${esc(i.law)}</p>`:""}
      ${ch.length||n.length?`<div class="cb">${ch.map(c=>`<button class="btn" data-ch="${c}">看講義${ch.length>1?" "+c:""}</button>`).join("")}${n.length?`<button class="btn" data-cq="${i.id}">看受影響的 ${n.length} 題</button>`:""}</div>`:""}</section>`}
  function page(){
    const e=ex();
    const top=`<div class="nh"><button class="cbtn" id="nb" aria-label="返回">${IC.back}</button><b>法規變動提醒</b><span style="width:46px"></span></div>`;
    const bk=()=>{$("#nb").onclick=()=>{const b=back;back="";if(b)location.hash=b;else{tab="home";location.hash=""}}};
    if(!D){box.innerHTML=top+`<div class="empty">${bad?"載入失敗，請檢查網路後再打開一次。":"載入中…"}</div>`;bk();load().then(()=>{if(location.hash==="#n-chg")page()},()=>{const m=box.querySelector(".empty");m&&(m.textContent="載入失敗，請檢查網路後再打開一次。")});return}
    const it=D.items.filter(i=>inEx(i,e)),s=soon().filter(i=>inEx(i,e)),dr=it.filter(i=>i.st==="D"),dn=it.filter(i=>!s.includes(i)&&i.st!=="D").sort((a,b)=>a.st==="O"?1:b.st==="O"?-1:a.d<b.d?1:-1),E=D.exam.find(x=>x[0]===e),d=left(E[2]);
    const ids=Object.keys(D.q).filter(k=>(k[0]==="d")===(e==="ds")),bx=ids.filter(k=>D.q[k].x);
    box.innerHTML=top+`<article class="nb na chg"><h2>別寫到舊規定</h2>
      <p class="lead">${esc(E[1])}暫定 ${E[3]}考試${d>0?`，還有 ${d} 天`:""}。這段期間法規還可能再改。</p>
      <div class="bx tr"><b>作答原則</b><ul><li>題目沒有特別說明時，用考試當天有效的規定。</li><li>計算題先看題目給的死亡日、贈與日或交易日，用那一天的規定。</li>${e==="ds"?"<li>遇到新舊交接，先寫新規定，再用一句話補充舊規定和施行日。</li>":"<li>舊題的公布答案是當年的答案，不一定適用現在。</li>"}</ul></div>
      <div class="bx ${old()?"tr":"mn"}"><b>最後核對日：${roc(D.as_)}</b><p style="font-weight:500">${old()?"距離上次核對已超過 90 天，內容可能過時。":"之後的修法不會自動出現在這裡。"}考前一個月，請到<a href="https://law.moj.gov.tw/News/NewsList.aspx?type=l" target="_blank" rel="noopener">全國法規資料庫</a>和<a href="https://www.moi.gov.tw/News.aspx?n=145" target="_blank" rel="noopener">內政部法規發布</a>再查一次。</p></div>
      ${s.length?`<h3>快要施行</h3>${s.map(i=>item(i,e)).join("")}`:""}${dr.length?`<h3>可能會改，還沒定案</h3>${dr.map(i=>item(i,e)).join("")}`:""}
      <h3>已經改了，別寫舊的</h3>
      <button class="btn pri" id="cAll" style="width:100%;margin-bottom:8px">練全部 ${ids.length} 題規定已改的舊題</button>${bx.length?`<p class="hint">其中 ${bx.length} 題，當年的公布答案照現在的規定已經不能用。</p>`:""}
      ${dn.map(i=>item(i,e)).join("")}</article>`;
    bk();const go=(k,t,l)=>start(e==="ds"?{ds:true,key:"chg-"+k,title:t,ids:l,fresh:true}:{key:"chg-"+k,title:t,ids:l,fresh:true});
    $("#cAll").onclick=()=>go("all","規定已改的舊題",ids);
    box.querySelectorAll("[data-ch]").forEach(b=>b.onclick=()=>{location.hash="#n-"+b.dataset.ch});
    box.querySelectorAll("[data-cq]").forEach(b=>b.onclick=()=>{const i=D.items.find(x=>x.id===b.dataset.cq);go(i.id,i.t,i.q.filter(q=>(q[0]==="d")===(e==="ds")))});
  }
  function load(){return D?Promise.resolve(D):fetch(ME+"changes.json").then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{D=d;bad=false;return d}).catch(e=>{bad=true;throw e})}
  function redraw(){Voice.mark();const y=window.scrollY;if(!$("#home").classList.contains("hide")&&tab==="home"&&(QS&&QS.length)){renderHome();window.scrollTo(0,y)}
    else if(cur&&!cur.resultView&&!$("#quiz").classList.contains("hide")&&D.q[cur.ids[cur.pos]]&&!(cur.ds&&document.activeElement&&document.activeElement.id==="dsA")){renderQ();window.scrollTo(0,y)}}
  const rec=k=>D?D.items.filter(i=>i.c.includes(k)&&(i.st==="D"||i.d>"2023")):[];
  const lead=q=>{const f=q.i.map(k=>D.items.find(i=>i.id===k)).find(i=>i&&i.st==="K"&&i.d.length===10&&i.d>now());return f?`${roc(f.d)}起改用新規定`:""};
  return{load,redraw,page,card,
    warn(id,exam){const q=D&&D.q[id];return q?`<div class="chw"><b>⚠ 這題的規定已經改了</b>${exam?"模擬測驗仍照當年公布答案計分。":"答案照當年公布的為準，作答後會顯示現在的規定。"}</div>`:""},
    now(id,ns){const q=D&&D.q[id];if(!q)return"";const f=lead(q);return `<div class="chw nw"><b>⚠ ${f||(q.x?"現在不能照當年答案寫":"規定已經改了")}</b>${esc(q.n)}${ns?"":`<button data-chg="1">看法規變動提醒</button>`}</div>`},
    box(k){const l=rec(k);if(!l.length)return"";
      return `<div class="bx tr"><b>法規變動，別寫到舊的</b><ul>${l.map(i=>`<li>${i.st==="D"?"草案未定":roc(i.d)+"起"}：${esc(i.t)}</li>`).join("")}</ul><button class="chl" data-chg="1">看新舊對照</button></div>`},
    bind(){document.querySelectorAll("#home [data-chg],#notes [data-chg]").forEach(b=>b.onclick=()=>{back=/^#n-/.test(location.hash)?location.hash:"";if(!D&&bad)load().then(redraw,()=>{});location.hash="#n-chg"})},
    has:k=>rec(k).length>0,
    tip:k=>rec(k).map(i=>i.t).join("、"),
    voice(k){const el=document.getElementById("v-chg"),l=rec(k);if(!el)return;el.className=l.length?"chw nw":"hide";
      el.innerHTML=l.length?`<b>⚠ 這堂的法規變動</b>${l.map(i=>`<p>${i.st==="D"?"草案未定":roc(i.d)+"起"}：<strong>${esc(i.t)}</strong>。${esc(i.st==="D"?i.how:i.new)}</p>`).join("")}<button>看新舊對照</button>`:"";
      const b=el.querySelector("button");b&&(b.onclick=()=>{S.exam="rea";save();back="#v";location.hash="#n-chg"})},
    bindQ(){document.querySelectorAll("#quiz [data-chg]").forEach(b=>b.onclick=()=>chgSheet(D,cur.ids[cur.pos],item))}
  };
})();
function chgSheet(D,id,item){const e=id[0]==="d"?"ds":"rea";sheet(`<h3>法規變動</h3><div class="na chg">${D.q[id].i.map(k=>item(Object.assign({},D.items.find(i=>i.id===k),{c:[],q:[]}),e)).join("")}</div>`)}
Chg.load().then(Chg.redraw,()=>{});

/* ---------- 自動更新：發現正式站換了新版 app.js 就重新載入 ---------- */
(function(){
  const me=(document.currentScript&&document.currentScript.src||"").match(/exam@([0-9a-f]{7,40})\//);
  if(!me||location.protocol!=="https:")return;
  let busy=false,last=Date.now(),bar=null;
  const inQuiz=()=>(cur&&!$("#quiz").classList.contains("hide"))||(POD.a&&!POD.a.paused)||Voice.playing()||/^#n-/.test(location.hash);
  function showBar(){
    if(bar)return;bar=document.createElement("button");bar.textContent="有新版本，點這裡更新";
    bar.style.cssText="position:fixed;left:50%;transform:translateX(-50%);bottom:calc(84px + env(safe-area-inset-bottom));z-index:9999;border:0;border-radius:999px;padding:10px 18px;background:#1d4fb8;color:#fff;font-size:15px;font-weight:700;box-shadow:0 6px 20px rgba(0,0,0,.25)";
    bar.onclick=()=>location.reload();document.body.appendChild(bar);
  }
  function check(){
    if(busy||document.hidden)return;busy=true;last=Date.now();
    fetch("/?v="+Date.now(),{cache:"no-store"}).then(r=>r.ok?r.text():"").then(h=>{
      const m=h.match(/exam@([0-9a-f]{7,40})\/app\.js/);
      if(m&&m[1]!==me[1]){let tried="";try{tried=sessionStorage.getItem("rea_upd")||""}catch(e){}if(inQuiz()||tried===m[1])showBar();else{try{sessionStorage.setItem("rea_upd",m[1])}catch(e){}location.reload()}}
    }).catch(()=>{}).finally(()=>{busy=false});
  }
  document.addEventListener("visibilitychange",()=>{if(!document.hidden&&Date.now()-last>60000)check()});
  setInterval(check,30*60*1000);
  setTimeout(check,3000);
})();
