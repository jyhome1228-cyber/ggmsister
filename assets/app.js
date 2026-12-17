'use strict';
(()=>{

const programs=[
  {
    "id": "consultation",
    "en": "Skin Consultation & Care",
    "name": "상담차트 판독법 & 재생프로그램",
    "desc": "상담차트에 담긴 고객 정보를 이해하고, 상담에서 피부 관리 계획으로 이어지는 과정을 배웁니다. 재생프로그램 실기를 통해 현장 적용 방법을 함께 살펴봅니다.",
    "topics": [
      "상담차트 판독과 고객 상담",
      "재생프로그램 실기",
      "현장 관리 계획과 상담의 연결"
    ],
    "audience": "피부 상담의 기초를 체계적으로 정리하고 관리 프로그램 구성 역량을 높이고 싶은 테라피스트 및 에스테틱 종사자",
    "match": "상담차트 판독법 + 재생프로그램"
  },
  {
    "id": "fascia",
    "en": "Consultation & Fascia Technique",
    "name": "상담차트 판독법 & 근막 테크닉",
    "desc": "고객 상담 내용을 바탕으로 관리 방향을 생각하고, 근막 관리의 기본 원리와 실무 테크닉을 함께 다루는 교육입니다.",
    "topics": [
      "상담차트 판독법",
      "근막 관리 테크닉",
      "고객별 관리 방향에 대한 이해"
    ],
    "audience": "고객 상담과 바디케어 실무를 연결하고 근막 관리 테크닉을 학습하고 싶은 에스테틱 종사자",
    "match": "근막 테크닉"
  },
  {
    "id": "ems",
    "en": "Terranova EMS Body Care",
    "name": "테라노바 EMS 바디케어",
    "desc": "테라노바 EMS의 기기 이론과 활용, 바디케어 실기를 연결하는 교육입니다. 고객 상담과 관리 프로그램 응용, 샵 운영 경험도 함께 다룹니다.",
    "topics": [
      "EMS 기기 이론과 활용 이해",
      "근막 및 바디케어 실기",
      "고객 안내와 관리 프로그램 응용",
      "샵 운영 경험과 질의응답"
    ],
    "audience": "테라노바 사용자, EMS 기기 이론과 현장 활용을 배우고 싶은 에스테틱 종사자",
    "match": "테라노바 EMS"
  },
  {
    "id": "skin",
    "en": "Professional Skin Care",
    "name": "문제성 피부 건강미 테크닉",
    "desc": "문제성 피부 관리에 관한 건강미의 교육 프로그램입니다.",
    "topics": [
      "문제성 피부 관리 테크닉"
    ],
    "audience": "문제성 피부 관리에 관심 있는 에스테틱 종사자",
    "match": "문제성 피부",
    "pending": true
  },
  {
    "id": "collab",
    "en": "Collaborative Education",
    "name": "기업 협업 세미나",
    "desc": "에스테틱 기업 및 브랜드와 협업하여 진행하는 교육입니다. 주제와 구성은 행사별로 다릅니다.",
    "topics": [
      "기업별 협업 교육",
      "행사별 전문 주제"
    ],
    "audience": "협업 세미나에 관심 있는 업계 종사자",
    "match": "엘코스메틱|리시 컴퍼니|TALK. TOUCH. TECH."
  }
];
const past=[['08.24','대구','상담차트 판독법 + 재생프로그램 실기','프로핏'],['09.21','대구','상담차트 판독법 + 재생프로그램 실기 2차 앵콜','프로핏'],['10.07','부산','엘코스메틱 세미나',''],['10.20','미확인','리시 컴퍼니 세미나',''],['11.02','대구','테라노바 EMS 바디케어 세미나',''],['11.03','광주','상담차트 판독법 + 근막 테크닉 세미나','뷰티슬림'],['11.23','부산','테라노바 EMS 바디케어 세미나','']];
const future=[['2026.12.14','대구','문제성 피부 건강미 테크닉','예정'],['2027.01.11','부산','TALK. TOUCH. TECH.','L COSMETIC · 예정']];
const scheduleMeta={
 '2026.12.14':{id:'daegu-skin-1214',time:'시간 추후 안내',description:'문제성 피부 관리에 관한 건강미의 테크닉을 살펴보는 교육입니다.'},
 '2027.01.11':{id:'busan-talk-0111',time:'11:00–17:00',description:'고객 상담과 관리 테크닉, AI 마케팅을 함께 만나는 협업 세미나입니다.'}
};

const archiveMeta=[
{id:'profit-0824',year:null,program:'consultation',partner:'프로핏'},
{id:'profit-0921',year:null,program:'consultation',partner:'프로핏'},
{id:'lcosmetic-1007',year:2026,program:'collab',partner:'엘코스메틱'},
{id:'rici-1020',year:2026,program:'collab',partner:'리시 컴퍼니'},
{id:'daegu-ems-1102',year:2026,program:'ems'},
{id:'gwangju-1103',year:2026,program:'fascia',partner:'뷰티슬림'},
{id:'busan-ems-1123',year:2026,program:'ems',reviewPending:true}
];
const archiveDetails={
  "busan-ems-1123": {
    "description": "테라노바 EMS 바디케어 교육 기록입니다. 부산 세미나 수강 후기에서 기기 활용과 실기, 고객 상담 및 샵 운영에 관한 경험이 확인됩니다.",
    "topics": [
      "기기 이론과 실전 활용",
      "근막 테크닉",
      "고객 상담 및 샵 운영",
      "질의응답"
    ],
    "note": "교육 내용은 제공된 부산 수강 후기를 바탕으로 정리했습니다."
  },
  "gwangju-1103": {
    "description": "광주 뷰티슬림과 함께 상담차트 판독법과 근막 테크닉을 다룬 세미나입니다.",
    "topics": [
      "상담차트 판독법",
      "근막 테크닉"
    ]
  },
  "daegu-ems-1102": {
    "description": "대구에서 진행한 테라노바 EMS 바디케어 교육입니다. ",
    "topics": [
      "테라노바 EMS 바디케어"
    ]
  },
  "rici-1020": {
    "description": "리시 컴퍼니와 함께한 기업 협업 세미나입니다. ",
    "topics": []
  },
  "lcosmetic-1007": {
    "description": "엘코스메틱과 함께한 부산 협업 세미나입니다. ",
    "topics": []
  },
  "profit-0921": {
    "description": "상담차트 판독법과 재생프로그램 실기를 주제로 진행한 2차 앵콜 세미나입니다.",
    "topics": [
      "상담차트 판독법",
      "재생프로그램 실기"
    ]
  },
  "profit-0824": {
    "description": "대구 프로핏에서 상담차트 판독법과 재생프로그램 실기를 주제로 진행한 교육입니다.",
    "topics": [
      "상담차트 판독법",
      "재생프로그램 실기"
    ]
  }
};
const archiveRecords=past.map(([date,city,title,note],i)=>({...archiveMeta[i],date,city,title,note,poster:null,photos:[],reviewIds:[]}));
const page=document.body.dataset.page||'home',base=page==='home'?'./':page==='detail'?'../../':'../';
const $=s=>document.querySelector(s);
const url=(route='',suffix='')=>base+(route?route+'/':'')+suffix;
const eventUrl=id=>url('events',encodeURIComponent(id)+'/');
function el(tag,txt,cls){const e=document.createElement(tag);if(txt!==undefined&&txt!==null)e.textContent=txt;if(cls)e.className=cls;return e}
function link(text,href,cls='text-link'){const a=el('a',text,cls);a.href=href;return a}
function button(text,fn,cls){const b=el('button',text,cls);b.type='button';b.addEventListener('click',fn);return b}
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
function scheduleState(date){const iso=date.replaceAll('.','-');return iso<today()?'일정 안내':iso===today()?'오늘 예정':'개최 예정'}
function upcomingEvents(){return future.filter(x=>x[0].replaceAll('.','-')>=today()).sort((a,b)=>a[0].localeCompare(b[0]))}
function displayDate(date){const [y,m,d]=date.split('.');const day=new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',weekday:'long'}).format(new Date(date.replaceAll('.','-')+'T12:00:00+09:00'));return `${y}. ${m}. ${d} · ${day}`}
function renderSchedule(root){
 if(!root)return;root.replaceChildren();const items=upcomingEvents();
 if(!items.length){const empty=el('div',null,'schedule-empty');empty.append(el('h3','다음 교육 일정을 기다려 주세요.'),el('p','새 일정이 등록되면 이곳에서 확인할 수 있습니다.'),link('교육 분야 살펴보기',url('seminar','#program-title'),'text-link'));root.append(empty);return}
 for(const [date,city,title] of items){
  const meta=scheduleMeta[date],card=link('',eventUrl(meta.id),'schedule-card'),dateBlock=el('div',null,'schedule-date'),copy=el('div',null,'schedule-copy');
  const time=el('time',date.slice(5).replace('.', ' / '));time.dateTime=date.replaceAll('.','-');dateBlock.append(el('span',date.slice(0,4)),time,el('span',displayDate(date).split(' · ')[1]));
  const top=el('div',null,'schedule-card-top');top.append(el('span',city,'city-label'),el('span',scheduleState(date),'schedule-state'));
  copy.append(top,el('h3',title),el('p',meta.time,'schedule-time'),el('span','교육 내용 · 참여 안내','schedule-link'));
  card.append(dateBlock,copy);card.setAttribute('aria-label',`${displayDate(date)} ${city} ${title} 상세 안내`);root.append(card);
 }
}
function renderNextSeminar(){
 const root=$('#next-seminar'),item=upcomingEvents()[0];if(!root)return;
 const banner=root.closest('.home-next-line');if(!item){if(banner)banner.hidden=true;return}
 const [date,city,title]=item,meta=scheduleMeta[date],key='ggm-next-dismissed:'+date;
 try{if(sessionStorage.getItem(key)==='1'){if(banner)banner.hidden=true;return}}catch(e){}
 root.replaceChildren();
 const dateBlock=el('div',null,'next-date-block');
 const time=el('time',displayDate(date),'next-date');time.dateTime=date.replaceAll('.','-');
 dateBlock.append(el('p','곧 열리는 세미나','next-label'),time,el('span',city+' · '+meta.time,'next-time'));
 const copy=el('div',null,'next-banner-copy');
 copy.append(el('h2',title),el('p',meta.description,'next-description'));
 const foot=el('div',null,'next-footer');foot.append(link('교육 내용·참여 안내',eventUrl(meta.id),'cta'));
 const close=button('×',()=>{if(banner)banner.hidden=true;else root.hidden=true;try{sessionStorage.setItem(key,'1')}catch(e){}const next=$('#home-program-title');if(next){next.tabIndex=-1;next.focus({preventScroll:true})}},'next-dismiss');close.setAttribute('aria-label','다가오는 세미나 배너 닫기');close.title='닫기';
 root.append(dateBlock,copy,foot,close);
}

function events(root,items,kind='related'){
 if(!root)return;root.replaceChildren();
 if(!items.length){root.append(el('p','등록된 일정이 없습니다.','empty-message'));return}
 for(const [date,city,title,note] of items){const row=el('article',null,'event'),meta=el('div',null,'event-meta'),copy=el('div',null,'event-copy'),isFuture=future.some(x=>x[0]===date&&x[2]===title);
 const time=el('time',date);if(/^\d{4}\.\d{2}\.\d{2}$/.test(date))time.dateTime=date.replaceAll('.','-');meta.append(time);if(city&&city!=='미확인')meta.append(el('span',city));const match=archiveRecords.find(x=>x.date===date&&x.city===city&&x.title===title);const id=match?.id||(date==='2026.12.14'?'daegu-skin-1214':date==='2027.01.11'?'busan-talk-0111':null);const heading=el('strong',title);if(id){heading.replaceChildren(link(title,eventUrl(id),'event-title-link'))}copy.append(heading);if(isFuture){const clean=(note||'').replace(/\s*·?\s*예정$/,'').trim();copy.append(el('small',[clean,scheduleState(date)].filter(Boolean).join(' · '),'event-status'))}else if(note)copy.append(el('small',note));
 row.append(meta,copy);root.append(row);}
}
function initHome(){
 initHomeReviews();
 renderNextSeminar();
 const root=$('#home-archive');root.replaceChildren();
 for(const x of archiveRecords.slice().reverse().slice(0,3)){
 const a=link('',eventUrl(x.id),'home-archive-row');
 a.append(el('span',x.date,'home-archive-date'),el('div',x.city==='미확인'?'':x.city,'home-archive-city'),el('strong',x.title),el('span','상세 보기','home-archive-more'));root.append(a)}
 // Preserve bookmarked section URLs from the previous single-page site.
 const hash=location.hash.slice(1),route=hash.startsWith('program-')||hash==='schedule'?'seminar':['instructor','seminar','archive','reviews'].includes(hash)?hash:null;
 if(route)location.replace(url(route,hash===route?'':'#'+hash));
}
function initHomeReviews(){
 const panel=$('#home-review-featured'),summary=$('#home-review-summary'),grid=$('#home-review-grid'),controls=$('#home-review-controls');
 if(!panel||!summary||!grid||!controls)return;
 const rows=reviewRows.filter(x=>x.featured===true).slice(0,8);
 if(!rows.length){panel.hidden=true;summary.hidden=false;return;}
 panel.hidden=false;summary.hidden=true;
 const mobile=matchMedia('(max-width: 720px)'),tablet=matchMedia('(max-width: 1000px)'),reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
 const prev=$('#home-review-prev'),next=$('#home-review-next'),position=$('#home-review-position'),toggle=$('#home-review-toggle');
 let index=0,autoplayPaused=false,timer=null,touchStartX=null;
 const pageSize=()=>mobile.matches?1:tablet.matches?2:4;
 const pageCount=()=>Math.ceil(rows.length/pageSize());
 const shorten=value=>{
  const s=String(value).replace(/\s+/g,' ').trim();
  if(s.length<=108)return s;
  let cut=s.slice(0,108).replace(/\s+\S*$/,'');
  if(cut.length<77)cut=s.slice(0,108);
  return cut+'…';
 };
 function card(x){
  const e=archiveRecords.find(y=>y.id===x.eventId);
  const c=el('article',null,'home-review-card');
  const head=el('div',null,'home-review-card-head');
  const stars=el('span','“','home-review-stars');stars.setAttribute('aria-hidden','true');
  head.append(el('span',x.topic||'수강 후기','home-review-topic'),stars);
  const foot=el('div',null,'home-review-card-foot');
  const a=link('후기 읽기',url('reviews','?event='+encodeURIComponent(x.eventId)+'&review='+encodeURIComponent(x.id)),'home-review-card-link');
  a.setAttribute('aria-label',(x.topic||'수강')+' 후기 상세 읽기');
  foot.append(el('span',e?e.city+' 세미나 수강 후기':'수강생 후기'),a);
  c.append(head,el('blockquote',shorten(x.excerpt)),foot);
  return c;
 }
 function render(){
  const count=pageCount();index=(index%count+count)%count;
  grid.replaceChildren(...rows.slice(index*pageSize(),(index+1)*pageSize()).map(card));
  grid.classList.remove('home-review-animate');
  if(!reducedMotion.matches){void grid.offsetWidth;grid.classList.add('home-review-animate');}
  controls.hidden=count<=1;
  prev.disabled=count<=1;next.disabled=count<=1;
  position.textContent=(index+1)+' / '+count;
  toggle.textContent=autoplayPaused?'재생':'일시정지';
  toggle.setAttribute('aria-pressed',String(autoplayPaused));
  toggle.setAttribute('aria-label',autoplayPaused?'후기 자동 롤링 재생':'후기 자동 롤링 일시정지');
 }
 function stopAuto(){if(timer!==null){clearInterval(timer);timer=null;}}
 function canAuto(){return pageCount()>1&&!autoplayPaused&&!reducedMotion.matches&&!document.hidden&&!panel.matches(':hover')&&!controls.matches(':hover')&&!panel.contains(document.activeElement)&&!controls.contains(document.activeElement);}
 function updateAuto(){
  stopAuto();
  if(canAuto())timer=setInterval(()=>{index=(index+1)%pageCount();render();},6000);
 }
 function navigate(delta){index=(index+delta+pageCount())%pageCount();render();updateAuto();}
 prev.addEventListener('click',()=>navigate(-1));
 next.addEventListener('click',()=>navigate(1));
 toggle.addEventListener('click',()=>{
  autoplayPaused=!autoplayPaused;
  render();updateAuto();
 });
 for(const node of [panel,controls]){
  node.addEventListener('mouseenter',updateAuto);
  node.addEventListener('mouseleave',updateAuto);
  node.addEventListener('focusin',updateAuto);
  node.addEventListener('focusout',()=>setTimeout(updateAuto,0));
 }
 grid.addEventListener('touchstart',e=>{touchStartX=e.changedTouches[0]?.screenX??null;},{passive:true});
 grid.addEventListener('touchend',e=>{
  if(touchStartX===null)return;
  const dx=(e.changedTouches[0]?.screenX??touchStartX)-touchStartX;
  touchStartX=null;
  if(Math.abs(dx)>45)navigate(dx<0?1:-1);
 },{passive:true});
 const onResize=()=>{index=0;render();updateAuto();};
 for(const mq of [mobile,tablet,reducedMotion]){
  if(mq.addEventListener)mq.addEventListener('change',onResize);
  else if(mq.addListener)mq.addListener(onResize);
 }
 document.addEventListener('visibilitychange',updateAuto);
 window.addEventListener('pagehide',stopAuto,{once:true});
 render();updateAuto();
}
function initPrograms(){
 renderSchedule($('#upcoming'));
 const root=$('#programs'),jump=$('#program-jump');if(!root)return;
 root.replaceChildren();if(jump)jump.replaceChildren();
 const short={consultation:'상담차트·재생',fascia:'근막 테크닉',ems:'EMS 바디케어',skin:'문제성 피부',collab:'기업 협업'};
 for(const p of programs){
 if(jump)jump.append(link(short[p.id]||p.name,'#program-'+p.id,'program-jump-link'));
 const card=el('article',null,'program-detail');card.id='program-'+p.id;
 const intro=el('div',null,'program-intro');intro.append(el('h3',p.name),el('p',p.desc));
 const audience=el('div',null,'program-audience');audience.append(el('h4','추천 대상'),el('p',p.audience));intro.append(audience);
 const detail=el('div',null,'program-content');detail.append(el('h4',p.pending?'안내된 교육 주제':'주요 교육 주제'));
 const ul=el('ul',null,'program-topic-list');for(const t of p.topics)ul.append(el('li',t));detail.append(ul);

 const related=[...past,...future].filter(x=>p.match.split('|').some(s=>x[2].includes(s)));
 if(related.length){const disclosure=el('details',null,'program-related');disclosure.append(el('summary','관련 세미나 '+related.length+'건'));const list=el('div',null,'related-events');events(list,related.slice().reverse());disclosure.append(list);detail.append(disclosure)}
 const actions=el('div',null,'program-actions');
 const next=upcomingEvents().find(x=>p.match.split('|').some(s=>x[2].includes(s)));
 if(next){const route=eventUrl(scheduleMeta[next[0]].id);const upcoming=link('',route,'program-upcoming');upcoming.append(el('span','다가오는 교육','program-upcoming-label'),el('strong',next[0]+' · '+next[1]),el('span',next[2]),el('span','교육 내용과 참여 안내','program-upcoming-link'));detail.prepend(upcoming);}
 if(archiveRecords.some(x=>x.program===p.id))actions.append(link('교육 이력 보기',url('archive','?program='+p.id),'text-link'));
 if(p.id==='ems')actions.append(link('수강 후기 보기',url('reviews','?event=busan-ems-1123'),'text-link'));
 detail.append(actions);card.append(intro,detail);root.append(card);
 }
 // Present the catalogue as a selectable index and a single complete programme.
 if(jump){
  const cards=[...root.querySelectorAll('.program-detail')], links=[...jump.querySelectorAll('a')];
  for(const card of cards){
   const intro=card.querySelector('.program-intro'),detail=card.querySelector('.program-content');
   const title=intro?.querySelector('h3');if(title){title.classList.add('program-panel-title');card.prepend(title)}
   const desc=intro?.querySelector(':scope > p'),audience=intro?.querySelector('.program-audience'),topics=detail?.querySelector('.program-topic-list'),topicTitle=detail?.querySelector('h4'),related=detail?.querySelector('.program-related'),actions=detail?.querySelector('.program-actions'),upcoming=detail?.querySelector('.program-upcoming');
   function section(label,content,kind){const row=el('section',null,'program-info-section program-section-'+kind);row.append(el('h4',label));const body=el('div',null,'program-info-body');if(content)body.append(content);row.append(body);card.append(row);return row;}
   if(desc)section('교육 소개',desc,'intro');
   if(topics)section(topicTitle?.textContent||'주요 교육 주제',topics,'topics');
   if(audience){const p=audience.querySelector('p');if(p)section('추천 대상',p,'audience')}
   if(upcoming)section('다가오는 교육',upcoming,'upcoming');
   if(related){const events=related.querySelector('.related-events');if(events)section(related.querySelector('summary')?.textContent||'관련 세미나',events,'related')}
   if(actions&&actions.childElementCount)card.append(actions);
   intro?.remove();detail?.remove();
  }
  root.classList.add('program-list-selectable');jump.classList.add('program-index-selectable');
  function selectProgram(id){
   const current=cards.find(c=>c.id===id)||cards[0];if(!current)return;
   cards.forEach(card=>{card.hidden=card!==current});
   links.forEach(a=>{const selected=a.hash==='#'+current.id;a.setAttribute('aria-controls',a.hash.slice(1));if(selected)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
  }
  const validHash=()=>cards.some(card=>'#'+card.id===location.hash);
  selectProgram(validHash()?location.hash.slice(1):cards[0]?.id);
  links.forEach(a=>a.addEventListener('click',e=>{
   if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
   e.preventDefault();const id=a.hash.slice(1);selectProgram(id);
   if(location.hash!==a.hash)history.pushState(null,'',a.hash);
  }));
  const syncHash=()=>{if(validHash())selectProgram(location.hash.slice(1));else if(!location.hash)selectProgram(cards[0]?.id)};
  window.addEventListener('hashchange',syncHash);window.addEventListener('popstate',syncHash);
  if(validHash())requestAnimationFrame(()=>jump.closest('.program-selector-layout')?.scrollIntoView({block:'start'}));
 }
}
const reviewRows=(Array.isArray(window.GGM_PUBLIC_REVIEWS)?window.GGM_PUBLIC_REVIEWS:[]).filter(x=>x&&x.approved===true&&x.id&&x.excerpt&&archiveRecords.some(e=>e.id===x.eventId));
function setupDialog(dialog,close,restore){close.addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>{const target=restore();if(target&&document.contains(target))target.focus({preventScroll:true})});dialog.addEventListener('click',e=>{if(e.target===dialog){const rect=dialog.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close()}})}
function initArchive(){
 const root=$('#history');if(!root)return;
 const params=new URLSearchParams(location.search);
 const cards=[...root.querySelectorAll('[data-event-id]')].map(card=>({card,event:archiveRecords.find(e=>e.id===card.dataset.eventId)})).filter(x=>x.event);
 const region=$('#archive-region'),program=$('#archive-program'),year=$('#archive-year'),query=$('#archive-search'),count=$('#archive-filter-count'),empty=$('#archive-filter-empty'),toolbar=$('#archive-filter-bar');
 if(!region||!program||!year||!query||!count||!empty||!toolbar)return;
 const programLabels={consultation:'상담차트·재생프로그램',fascia:'근막 테크닉',ems:'EMS 바디케어',collab:'기업 협업'};
 const cityLabel=v=>v;
 const yearLabel=v=>String(v);
 const option=(select,value,label)=>{const o=el('option',label);o.value=value;select.append(o)};
 for(const city of [...new Set(cards.map(x=>x.event.city))].filter(v=>v&&v!=='미확인'))option(region,city,cityLabel(city));
 for(const id of [...new Set(cards.map(x=>x.event.program))])option(program,id,programLabels[id]||id);
 for(const value of [...new Set(cards.map(x=>x.event.year))].filter(v=>v!==null))option(year,String(value),yearLabel(value));
 function apply(){
  syncFilters.forEach(sync=>sync());
  const q=query.value.trim().toLocaleLowerCase();let visible=0;
  for(const {card,event:e} of cards){
   const valid=(!region.value||region.value===e.city)&&(!program.value||program.value===e.program)&&(!year.value||year.value===(e.year===null?'unknown':String(e.year)))&&(!q||[e.title,e.city,e.partner,e.date,programLabels[e.program],card.textContent].filter(Boolean).join(' ').toLocaleLowerCase().includes(q));
   card.hidden=!valid;if(!valid)card.open=false;else visible++;
  }
  count.textContent=visible+'건의 교육 이력';empty.hidden=visible>0;
 }
 const setFrom=(select,value)=>{if(value&&[...select.options].some(x=>x.value===value))select.value=value};
 setFrom(program,params.get('program'));setFrom(region,params.get('region'));setFrom(year,params.get('year'));
 const eventId=params.get('event'),selected=cards.find(x=>x.event.id===eventId);
 if(selected){region.value='';program.value='';year.value='';}
 const syncFilters=[region,program,year].map(enhanceFilterSelect);
 for(const select of [region,program,year])select.addEventListener('change',apply);
 query.addEventListener('input',e=>{if(!e.isComposing)apply()});query.addEventListener('compositionend',apply);
 const reset=()=>{region.value='';program.value='';year.value='';query.value='';apply()};
 $('#archive-filter-reset')?.addEventListener('click',reset);$('#archive-empty-reset')?.addEventListener('click',reset);
 toolbar.hidden=false;count.hidden=false;apply();
 if(selected){selected.card.open=true;requestAnimationFrame(()=>selected.card.scrollIntoView({block:'nearest'}))}
}
function enhanceFilterSelect(select){
 const label=select.closest('label');if(!label)return ()=>{};
 const name=label.textContent.replace(select.textContent,'').trim()||'필터';
 const wrapper=el('div',null,'review-select-wrap'),trigger=button(' ',()=>toggle(menu.hidden),'review-select-trigger');
 const menu=el('div',null,'review-select-menu');menu.hidden=true;menu.id=select.id+'-options';menu.setAttribute('role','group');menu.setAttribute('aria-label',name+' 선택');
 trigger.setAttribute('aria-expanded','false');trigger.setAttribute('aria-controls',menu.id);
 const value=el('span',null,'review-select-value'),chevron=el('span',null,'review-select-chevron');chevron.setAttribute('aria-hidden','true');trigger.replaceChildren(value,chevron);
 function sync(){value.textContent=select.selectedOptions[0]?.textContent||'';trigger.setAttribute('aria-label',name+': '+value.textContent);for(const item of menu.children){const active=item.dataset.value===select.value;item.setAttribute('aria-pressed',String(active));}}
 function toggle(open){menu.hidden=!open;trigger.setAttribute('aria-expanded',String(open));if(open){const active=menu.querySelector('[aria-pressed="true"]');(active||menu.firstElementChild)?.focus();}}
 for(const option of select.options){const item=button(option.textContent,()=>{select.value=option.value;select.dispatchEvent(new Event('change',{bubbles:true}));toggle(false);trigger.focus()},'review-select-option');item.dataset.value=option.value;menu.append(item)}
 select.hidden=true;label.insertAdjacentElement('afterend',wrapper);wrapper.append(el('span',name,'review-select-label'),trigger,menu);label.hidden=true;
 wrapper.addEventListener('keydown',e=>{if(e.key==='Escape'){toggle(false);trigger.focus();e.preventDefault()}else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(menu.hidden){toggle(true);return}const items=[...menu.children],idx=items.indexOf(document.activeElement);items[(idx+(e.key==='ArrowDown'?1:-1)+items.length)%items.length]?.focus()}});
 document.addEventListener('click',e=>{if(!wrapper.contains(e.target))toggle(false)});
 wrapper.addEventListener('focusout',e=>{if(e.relatedTarget&&!wrapper.contains(e.relatedTarget))toggle(false)});
 sync();return sync;
}
function initReviews(){
 const ev=$('#review-event'),topic=$('#review-topic'),list=$('#review-list'),count=$('#review-count'),more=$('#review-more'),dialog=$('#review-dialog'),toolbar=$('.review-toolbar'),search=$('#review-search'),context=$('#review-context');
 if(!ev||!topic||!list||!count||!more||!dialog||!search)return;
 const pageSize=12,params=new URLSearchParams(location.search);
 const requested=params.get('event'),selectedEvent=archiveRecords.find(e=>e.id===requested);
 let limit=pageSize,last=null;
 function label(x){const e=archiveRecords.find(e=>e.id===x.eventId);return e.city+' · '+e.title}
 function showContext(e){
  context.replaceChildren();context.hidden=!e;
  if(e)context.append(el('span',e.city+' 세미나','review-context-date'),el('strong',e.title),link('세미나 상세 보기',eventUrl(e.id),'text-link'));
 }
 if(!reviewRows.length)return;
 for(const e of archiveRecords.filter(e=>reviewRows.some(x=>x.eventId===e.id)||e.id===requested)){
  const o=el('option',e.city+' · '+e.title);o.value=e.id;ev.append(o);
 }
 if(selectedEvent)ev.value=selectedEvent.id;
 for(const value of new Set(reviewRows.map(x=>x.topic).filter(Boolean))){const o=el('option',value);o.value=value;topic.append(o)}
 function openReview(x,trigger){
  last=trigger;
  const root=$('#review-detail');root.replaceChildren();
  const title=el('h3',x.title||'수강생 후기');title.id='review-dialog-title';
  root.append(el('p','수강생이 전한 후기','review-detail-origin'),el('p',x.topic||'수강 후기','review-tag'),title,el('p',label(x),'note'));
  const content=el('div',null,'review-full-text');
  for(const paragraph of (x.body||x.excerpt).split(/\n\s*\n/).map(s=>s.replace(/\n/g,' ').trim()).filter(Boolean))content.append(el('p',paragraph,'review-paragraph'));
  root.append(content);
  root.append(el('p',x.attribution||'부산 세미나 수강 후기','review-attribution'));
  root.append(link('관련 세미나 보기',eventUrl(x.eventId),'text-link'));
  dialog.showModal();dialog.scrollTop=0;$('#review-close').focus({preventScroll:true});
 }
 setupDialog(dialog,$('#review-close'),()=>last);
 function card(x){
  const c=el('article',null,'review-card');c.dataset.reviewId=x.id;
  const header=el('div',null,'review-card-head');
  const origin=el('span',null,'review-origin');origin.append(el('span','✓','review-origin-icon'),' 실제 수강 후기');
  const stars=el('span','“','review-card-stars');stars.setAttribute('aria-hidden','true');
  header.append(origin,stars);
  c.append(header,el('span',x.topic||'수강 후기','review-tag'),el('blockquote',x.excerpt,'review-card-quote'));
  const foot=el('div',null,'review-card-foot');
  foot.append(el('p',x.attribution||'부산 세미나 수강 후기','review-attribution'));
  if(x.body!==x.excerpt||x.excerpt.length>80){
   const b=button('후기 더 읽기',()=>openReview(x,b),'review-detail-button');
   b.setAttribute('aria-label',(x.topic||'수강')+' 후기 더 읽기');foot.append(b);
  }
  c.append(foot);return c;
 }
 function filtered(){
  const q=search.value.trim().toLocaleLowerCase();
  return reviewRows.filter(x=>(!ev.value||x.eventId===ev.value)&&(!topic.value||x.topic===topic.value)&&(!q||[x.excerpt,x.body,x.topic,label(x)].filter(Boolean).join(' ').toLocaleLowerCase().includes(q)));
 }
 function reset(){ev.value='';topic.value='';search.value='';refresh()}
 function render(){
  const rows=filtered();list.replaceChildren();
  const shown=Math.min(rows.length,limit);
  count.textContent='후기 발췌 '+rows.length+'개'+(shown<rows.length?' · '+shown+'개 표시':'');
  more.hidden=rows.length<=limit;
  more.textContent='후기 더 보기 ('+Math.min(pageSize,Math.max(0,rows.length-limit))+'개)';
  if(!rows.length){
   const empty=el('div',null,'review-empty');
   empty.append(el('p','조건에 맞는 후기가 없습니다. 다른 주제나 검색어로 찾아보세요.'),button('전체 후기 보기',reset,'review-reset-inline'));
   list.append(empty);return;
  }
  for(const x of rows.slice(0,limit))list.append(card(x));
 }
 const syncFilters=[enhanceFilterSelect(ev),enhanceFilterSelect(topic)];
 function refresh(){syncFilters.forEach(sync=>sync());limit=pageSize;showContext(archiveRecords.find(e=>e.id===ev.value));render()}
 for(const select of [ev,topic])select.addEventListener('change',refresh);
 search.maxLength=120;
 search.addEventListener('input',e=>{if(!e.isComposing)refresh()});
 search.addEventListener('compositionend',refresh);
 $('#review-reset')?.addEventListener('click',reset);
 more.addEventListener('click',()=>{
  const firstNew=limit;limit+=pageSize;render();
  [...list.children].slice(firstNew).find(x=>x.querySelector('button'))?.querySelector('button').focus();
 });
 refresh();toolbar.hidden=false;count.hidden=false;
 const direct=reviewRows.find(x=>x.id===params.get('review')&&(!requested||x.eventId===requested));
 if(direct){
  const position=filtered().findIndex(x=>x.id===direct.id);
  if(position>=limit){limit=Math.ceil((position+1)/pageSize)*pageSize;render()}
  const trigger=[...list.children].find(x=>x.dataset.reviewId===direct.id)?.querySelector('button');
  openReview(direct,trigger||null);
 }
}
function initNav(){
 const nav=$('#site-nav'),toggle=$('.nav-toggle');if(!nav||!toggle)return;const mobile=matchMedia('(max-width: 900px)');
 function set(open){toggle.setAttribute('aria-expanded',String(open));nav.hidden=mobile.matches&&!open;toggle.textContent=open?'닫기':'메뉴';toggle.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기');document.body.classList.toggle('nav-open',mobile.matches&&open)}
 function sync(){toggle.hidden=!mobile.matches;set(false)}
 sync();document.body.classList.add('nav-ready');if(mobile.addEventListener)mobile.addEventListener('change',sync);else mobile.addListener(sync);
 toggle.addEventListener('click',()=>set(toggle.getAttribute('aria-expanded')!=='true'));nav.addEventListener('click',e=>{if(e.target.closest('a')&&mobile.matches)set(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mobile.matches&&toggle.getAttribute('aria-expanded')==='true'){set(false);toggle.focus()}});
 document.addEventListener('click',e=>{if(mobile.matches&&!e.target.closest('.site-header'))set(false)});
 nav.addEventListener('focusout',e=>{if(mobile.matches&&e.relatedTarget&&!e.relatedTarget.closest('.site-header'))set(false)});
}
async function copyAddress(address,status,message){
 if(!status)return;
 try{if(!navigator.clipboard?.writeText)throw new Error('clipboard-unavailable');await navigator.clipboard.writeText(address);status.replaceChildren(el('span',message||'링크를 복사했습니다.'));}
 catch(error){status.replaceChildren(el('span','아래 주소를 복사해 공유해 주세요.'));const input=el('input',null,'share-url');input.type='text';input.value=address;input.readOnly=true;input.setAttribute('aria-label','공유할 주소');status.append(input);input.focus();input.select();}
}
function initEventSharing(){
 const trigger=$('[data-share-event]');if(!trigger)return;
 const status=$('.share-status');
 trigger.addEventListener('click',async()=>{
  const title=$('#event-title')?.textContent||document.title;
  // Share the current deployment host; discard tracking parameters and section anchors.
  const shareUrl=new URL(location.pathname,location.origin).href;
  const message='건강미 세미나 · '+title;
  if(navigator.share){try{await navigator.share({title:message,text:'교육 내용과 참여 안내를 확인해 보세요.',url:shareUrl});status.textContent='';return}catch(error){if(error.name==='AbortError')return}}
  await copyAddress(shareUrl,status,'세미나 링크를 복사했습니다.');
 });
}
function initPhotoFallbacks(){
 const imgs=document.querySelectorAll('img[data-fallback-src]');
 for(const img of imgs){
  const fallback=()=>{
   const local=img.getAttribute('data-fallback-src');
   if(!local||img.getAttribute('src')===local)return;
   img.removeAttribute('data-fallback-src');
   img.src=local;
  };
  img.addEventListener('error',fallback,{once:true});
  if(img.loading!=='lazy'&&img.complete&&img.naturalWidth===0)fallback();
 }
}
initNav();
initPhotoFallbacks();
if(page==='home')initHome();else if(page==='seminar')initPrograms();else if(page==='archive')initArchive();else if(page==='reviews')initReviews();else if(page==='detail'){const status=$('[data-event-date]');if(status){status.textContent=scheduleState(status.dataset.eventDate.replaceAll('-','.'));if(status.dataset.eventDate<today()){const participation=$('#participation .note');if(participation)participation.textContent='안내된 날짜가 지난 일정입니다. 현재 접수 가능한 교육은 새로운 세미나 일정을 확인해 주세요.';}}initEventSharing();}
})();


