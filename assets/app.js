'use strict';
const programs=[
  {
    "id": "consultation",
    "en": "Skin Consultation & Care",
    "name": "상담차트 판독법 & 재생프로그램",
    "desc": "상담차트의 정보를 이해하고 피부 관리 프로그램의 구성과 실기를 함께 살펴보는 교육입니다.",
    "topics": [
      "상담차트 판독과 고객 상담",
      "재생프로그램 실기",
      "현장 관리 계획과 상담의 연결"
    ],
    "audience": "피부 상담과 관리 프로그램 구성에 관심 있는 에스테틱 종사자",
    "match": "상담차트 판독법 + 재생프로그램"
  },
  {
    "id": "fascia",
    "en": "Consultation & Fascia Technique",
    "name": "상담차트 판독법 & 근막 테크닉",
    "desc": "고객 상담과 근막 관리 실기라는 두 가지 교육 주제를 함께 다룹니다.",
    "topics": [
      "상담차트 판독법",
      "근막 관리 테크닉",
      "고객별 관리 방향에 대한 이해"
    ],
    "audience": "상담 역량과 바디케어 실무를 함께 발전시키고 싶은 종사자",
    "match": "근막 테크닉"
  },
  {
    "id": "ems",
    "en": "Terranova EMS Body Care",
    "name": "테라노바 EMS 바디케어",
    "desc": "에너지 기기 이론과 실제 사용 및 응용 경험을 연결하는 실무 중심 교육입니다.",
    "topics": [
      "EMS 기기 이론과 활용 이해",
      "근막 및 바디케어 실기",
      "고객 안내와 관리 프로그램 응용",
      "샵 운영 경험과 질의응답"
    ],
    "audience": "테라노바 사용자 또는 EMS 바디케어를 배우고 싶은 에스테틱 종사자",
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
const past=[['08.24','대구','상담차트 판독법 + 재생프로그램 실기','프로핏 · 연도 확인 필요'],['09.21','대구','상담차트 판독법 + 재생프로그램 실기 2차 앵콜','프로핏 · 연도 확인 필요'],['10.07','부산','엘코스메틱 세미나',''],['10.20','미확인','리시 컴퍼니 세미나','지역 확인 필요'],['11.02','대구','테라노바 EMS 바디케어 세미나',''],['11.03','광주','상담차트 판독법 + 근막 테크닉 세미나','뷰티슬림'],['11.23','부산','테라노바 EMS 바디케어 세미나','']];
const future=[['2026.12.14','대구','문제성 피부 건강미 테크닉','예정'],['2027.01.11','부산','TALK. TOUCH. TECH.','L COSMETIC · 예정']];
function el(tag,txt,cls){const e=document.createElement(tag);if(txt)e.textContent=txt;if(cls)e.className=cls;return e}
function events(root,items){root.replaceChildren();for(const [date,city,title,note] of items){const r=el('article','','event'),d=el('div');d.append(el('strong',title));if(note)d.append(el('small',note));r.append(el('time',date),el('span',city),d);root.append(r)}}
for(const p of programs){
 const card=el('article','','program-detail');card.id='program-'+p.id;
 const intro=el('div','','program-intro');intro.append(el('p',p.en,'eyebrow'),el('h3',p.name),el('p',p.desc));
 const detail=el('details','','program-expand');const summary=el('summary','교육 내용 및 관련 일정');detail.append(summary);
 const body=el('div','','program-body');body.append(el('h4',p.pending?'공개된 교육 주제':'주요 교육 주제'));const ul=el('ul');for(const topic of p.topics)ul.append(el('li',topic));body.append(ul,el('h4','추천 대상'),el('p',p.audience));
 if(p.pending)body.append(el('p','세부 커리큘럼은 확정 후 안내합니다.','note'));
 const related=[...past,...future].filter(x=>p.match.split('|').some(s=>x[2].includes(s)));
 if(related.length){body.append(el('h4','관련 세미나'));const list=el('div','','related-events');events(list,related.slice().reverse());body.append(list);}
 if(p.id==='ems'){const a=el('a','수강 후기 보기','text-link');a.href='#reviews';body.append(a);}
 detail.append(body);card.append(intro,detail);document.querySelector('#programs').append(card);
}

const archiveMeta=[
{id:'profit-0824',year:null,program:'consultation',partner:'프로핏'},
{id:'profit-0921',year:null,program:'consultation',partner:'프로핏'},
{id:'lcosmetic-1007',year:2026,program:'collab',partner:'엘코스메틱'},
{id:'rici-1020',year:2026,program:'collab',partner:'리시 컴퍼니'},
{id:'daegu-ems-1102',year:2026,program:'ems'},
{id:'gwangju-1103',year:2026,program:'fascia',partner:'뷰티슬림'},
{id:'busan-ems-1123',year:2026,program:'ems',reviewPending:true}
];
const archiveRecords=past.map(([date,city,title,note],i)=>({...archiveMeta[i],date,city,title,note,poster:null,photos:[],reviewIds:[]}));
const history=document.querySelector('#history'),filters=document.querySelector('#filters'),yearSelect=document.querySelector('#archive-year'),programSelect=document.querySelector('#archive-program'),search=document.querySelector('#archive-search'),count=document.querySelector('#archive-count'),dialog=document.querySelector('#archive-dialog'),detailRoot=document.querySelector('#archive-detail');
let cityFilter='전체',lastTrigger=null;
for(const p of programs){const o=el('option',p.name);o.value=p.id;programSelect.append(o)}
function showRecord(record,trigger){
 lastTrigger=trigger;detailRoot.replaceChildren();
 const title=el('h3',record.title);title.id='archive-dialog-title';
 detailRoot.append(el('p',(record.year?record.year+'년 · ':'연도 확인 중 · ')+record.date+' · '+record.city,'archive-date'),title);
 if(record.note)detailRoot.append(el('p',record.note,'note'));
 const program=programs.find(p=>p.id===record.program);
 if(record.partner)detailRoot.append(el('p','협력사: '+record.partner));
 if(program){detailRoot.append(el('h4','관련 교육 프로그램'),el('p',program.desc));const a=el('a','교육 프로그램 보기','text-link');a.href='#program-'+program.id;a.addEventListener('click',()=>{dialog.close();document.querySelector(a.getAttribute('href')+' details').open=true});detailRoot.append(a)}
 if(record.poster||record.photos.length){const gallery=el('div','','archive-gallery');for(const src of [record.poster,...record.photos].filter(Boolean)){const img=el('img');img.src=src;img.alt=record.title+' 교육 자료';img.loading='lazy';gallery.append(img)}detailRoot.append(el('h4','교육 현장'),gallery)}else{detailRoot.append(el('h4','교육 현장'),el('p','포스터 및 현장 사진 준비 중','note'))}
 if(record.reviewPending){detailRoot.append(el('h4','수강생 후기'),el('p','후기 자료를 검수하고 있습니다.','note'));const a=el('a','후기 영역 보기','text-link');a.href='#reviews';a.addEventListener('click',()=>dialog.close());detailRoot.append(a)}
 dialog.showModal();
}
document.querySelector('#archive-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>{if(lastTrigger&&document.contains(lastTrigger))lastTrigger.focus({preventScroll:true})});
function renderArchive(){
 const q=search.value.trim().toLocaleLowerCase();
 const rows=archiveRecords.filter(x=>(cityFilter==='전체'||x.city===cityFilter)&&(!yearSelect.value||(yearSelect.value==='unknown'?x.year===null:String(x.year)===yearSelect.value))&&(!programSelect.value||x.program===programSelect.value)&&(!q||[x.title,x.city,x.partner,x.date].join(' ').toLocaleLowerCase().includes(q))).slice().reverse();
 history.replaceChildren();count.textContent=rows.length+'건의 교육 기록';
 if(!rows.length){history.append(el('p','조건에 맞는 교육 기록이 없습니다.','archive-empty'));return}
 for(const x of rows){const item=el('article','','archive-entry'),date=el('div','','archive-date-block'),copy=el('div','','archive-copy'),b=el('button','상세 보기','archive-button');
 date.append(el('small',x.year?String(x.year)+' · 잠정':'연도 확인 중'),el('strong',x.date));
 copy.append(el('p',x.city+(x.partner?' · '+x.partner:''),'archive-city'),el('h3',x.title));if(x.note)copy.append(el('p',x.note,'note'));
 b.type='button';b.setAttribute('aria-label',x.title+' '+x.date+' 상세 보기');b.addEventListener('click',()=>showRecord(x,b));item.append(date,copy,b);history.append(item);}
}
for(const city of ['전체',...new Set(archiveRecords.map(x=>x.city))]){const b=el('button',city);b.type='button';b.setAttribute('aria-pressed',String(city==='전체'));b.addEventListener('click',()=>{cityFilter=city;for(const other of filters.children)other.setAttribute('aria-pressed',String(other===b));renderArchive()});filters.append(b)}
yearSelect.addEventListener('change',renderArchive);programSelect.addEventListener('change',renderArchive);search.addEventListener('input',renderArchive);renderArchive();events(document.querySelector('#upcoming'),future);

/* S06 review catalogue */
const reviewRows=(window.GGM_PUBLIC_REVIEWS||[]).filter(x=>x.approved===true&&x.id&&x.excerpt&&archiveRecords.some(e=>e.id===x.eventId));
const reviewEvent=document.querySelector('#review-event'),reviewTopic=document.querySelector('#review-topic'),reviewList=document.querySelector('#review-list'),reviewCount=document.querySelector('#review-count'),reviewMore=document.querySelector('#review-more'),reviewDialog=document.querySelector('#review-dialog');
let reviewLimit=9,featuredIndex=0,reviewTrigger=null;
for(const e of archiveRecords){const o=el('option',e.date+' · '+e.city+' · '+e.title);o.value=e.id;reviewEvent.append(o)}
for(const t of window.GGM_REVIEW_TOPICS||[]){const o=el('option',t);o.value=t;reviewTopic.append(o)}
function reviewLabel(x){const e=archiveRecords.find(e=>e.id===x.eventId);return e.city+' · '+e.title+' · '+e.date}
function openReview(x,trigger){reviewTrigger=trigger;const root=document.querySelector('#review-detail');root.replaceChildren();const title=el('h3','수강생 후기');title.id='review-dialog-title';root.append(title,el('p',reviewLabel(x),'note'),el('blockquote',x.body||x.excerpt),el('p',x.attribution||'세미나 참여자','note'));for(const src of x.images||[]){const img=el('img');img.src=src;img.alt='공개 동의를 받은 익명 후기 이미지';img.loading='lazy';root.append(img)}reviewDialog.showModal()}
document.querySelector('#review-close').addEventListener('click',()=>reviewDialog.close());reviewDialog.addEventListener('close',()=>{if(reviewTrigger&&document.contains(reviewTrigger))reviewTrigger.focus({preventScroll:true})});
function reviewCard(x){const card=el('article','','review-card');card.append(el('p',x.topic,'eyebrow'),el('blockquote',x.excerpt),el('p',x.attribution||'세미나 참여자','review-attribution'),el('p',reviewLabel(x),'note'));const b=el('button','후기 전문 보기');b.type='button';b.addEventListener('click',()=>openReview(x,b));card.append(b);return card}
function renderReviews(){const rows=reviewRows.filter(x=>(!reviewEvent.value||x.eventId===reviewEvent.value)&&(!reviewTopic.value||x.topic===reviewTopic.value));reviewList.replaceChildren();reviewCount.textContent='공개 후기 '+rows.length+'건';reviewMore.hidden=rows.length<=reviewLimit;if(!rows.length){reviewList.append(el('p',reviewRows.length?'선택한 조건에 맞는 후기가 없습니다.':'수강생 후기 자료는 확인 및 공개 준비 중입니다.','review-empty'));return}for(const x of rows.slice(0,reviewLimit))reviewList.append(reviewCard(x))}
for(const select of [reviewEvent,reviewTopic])select.addEventListener('change',()=>{reviewLimit=9;renderReviews()});reviewMore.addEventListener('click',()=>{reviewLimit+=9;renderReviews()});
const featured=reviewRows.filter(x=>x.featured).slice(0,6);
function renderFeatured(){document.querySelector('#review-featured').hidden=!featured.length;if(!featured.length)return;document.querySelector('#review-highlight').replaceChildren(reviewCard(featured[featuredIndex]));for(const id of ['review-prev','review-next'])document.querySelector('#'+id).disabled=featured.length<2}
document.querySelector('#review-prev').addEventListener('click',()=>{if(featured.length){featuredIndex=(featuredIndex+featured.length-1)%featured.length;renderFeatured()}});document.querySelector('#review-next').addEventListener('click',()=>{if(featured.length){featuredIndex=(featuredIndex+1)%featured.length;renderFeatured()}});
renderReviews();renderFeatured();

/* S08 accessible responsive navigation */
const siteNav=document.querySelector('#site-nav'),navToggle=document.querySelector('.nav-toggle'),mobileNav=matchMedia('(max-width:650px)');
function setMenu(open){navToggle.setAttribute('aria-expanded',String(open));siteNav.hidden=mobileNav.matches&&!open;navToggle.textContent=open?'닫기':'메뉴'}
function syncMenu(){navToggle.hidden=!mobileNav.matches;setMenu(false)}
syncMenu();mobileNav.addEventListener('change',syncMenu);
navToggle.addEventListener('click',()=>setMenu(navToggle.getAttribute('aria-expanded')!=='true'));
siteNav.addEventListener('click',e=>{if(e.target.closest('a')&&mobileNav.matches)setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mobileNav.matches&&navToggle.getAttribute('aria-expanded')==='true'){setMenu(false);navToggle.focus()}});
const navLinks=[...siteNav.querySelectorAll('a')];
function markSection(){const id=location.hash;navLinks.forEach(a=>{if(a.getAttribute('href')===id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
window.addEventListener('hashchange',markSection);markSection();
