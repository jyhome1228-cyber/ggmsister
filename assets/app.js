'use strict';
(()=>{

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
const archiveRecords=past.map(([date,city,title,note],i)=>({...archiveMeta[i],date,city,title,note,poster:null,photos:[],reviewIds:[]}));
const page=document.body.dataset.page||'home',base=page==='home'?'./':page==='detail'?'../../':'../';
const $=s=>document.querySelector(s);
const url=(route='',suffix='')=>base+(route?route+'/':'')+suffix;
const eventUrl=id=>url('events',encodeURIComponent(id)+'/');
function el(tag,txt,cls){const e=document.createElement(tag);if(txt!==undefined&&txt!==null)e.textContent=txt;if(cls)e.className=cls;return e}
function link(text,href,cls='text-link'){const a=el('a',text,cls);a.href=href;return a}
function button(text,fn,cls){const b=el('button',text,cls);b.type='button';b.addEventListener('click',fn);return b}
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
function scheduleState(date){const iso=date.replaceAll('.','-');return iso<today()?'개최 여부 확인 중':iso===today()?'오늘 예정':'개최 예정'}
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
 const root=$('#next-seminar'),item=upcomingEvents()[0];if(!root)return;if(!item){root.setAttribute('aria-label','세미나 안내');return}
 const [date,city,title]=item,meta=scheduleMeta[date];root.replaceChildren();
 const top=el('div',null,'next-top');top.append(el('p','가장 가까운 세미나','next-label'),el('span',scheduleState(date),'next-state'));
 const time=el('time',displayDate(date),'next-date');time.dateTime=date.replaceAll('.','-');
 root.append(top,el('p',city+' 세미나','next-city'),time,el('h2',title),el('p',meta.description,'next-description'));
 const foot=el('div',null,'next-footer');foot.append(link('교육 내용과 참여 안내',eventUrl(meta.id),'cta'),el('span',meta.time,'next-time'));root.append(foot);
}
function events(root,items,kind='related'){
 if(!root)return;root.replaceChildren();
 if(!items.length){root.append(el('p','등록된 일정이 없습니다.','empty-message'));return}
 for(const [date,city,title,note] of items){const row=el('article',null,'event'),meta=el('div',null,'event-meta'),copy=el('div',null,'event-copy'),isFuture=future.some(x=>x[0]===date&&x[2]===title);
 const time=el('time',date);if(/^\d{4}\.\d{2}\.\d{2}$/.test(date))time.dateTime=date.replaceAll('.','-');meta.append(time,el('span',city));const match=archiveRecords.find(x=>x.date===date&&x.city===city&&x.title===title);const id=match?.id||(date==='2026.12.14'?'daegu-skin-1214':date==='2027.01.11'?'busan-talk-0111':null);const heading=el('strong',title);if(id){heading.replaceChildren(link(title,eventUrl(id),'event-title-link'))}copy.append(heading);if(isFuture){const clean=(note||'').replace(/\s*·?\s*예정$/,'').trim();copy.append(el('small',[clean,scheduleState(date)].filter(Boolean).join(' · '),'event-status'))}else if(note)copy.append(el('small',note));
 row.append(meta,copy);root.append(row);}
}
function initHome(){
 initHomeReviews();
 renderNextSeminar();renderSchedule($('#home-upcoming'));
 const root=$('#home-archive');root.replaceChildren();
 for(const x of archiveRecords.slice().reverse().slice(0,3)){
 const a=link('',eventUrl(x.id),'home-archive-row');
 a.append(el('span',x.date,'home-archive-date'),el('div',x.city,'home-archive-city'),el('strong',x.title),el('span','상세 보기','home-archive-more'));root.append(a)}
 // Preserve bookmarked section URLs from the previous single-page site.
 const hash=location.hash.slice(1),route=hash.startsWith('program-')||hash==='schedule'?'seminar':['instructor','seminar','archive','reviews'].includes(hash)?hash:null;
 if(route)location.replace(url(route,hash===route?'':'#'+hash));
}
function initHomeReviews(){
 const panel=$('#home-review-featured'),summary=$('#home-review-summary'),grid=$('#home-review-grid'),controls=$('#home-review-controls');
 if(!panel||!summary||!grid||!controls)return;
 const rows=reviewRows.filter(x=>x.featured===true).slice(0,6);
 if(!rows.length)return;
 panel.hidden=false;summary.hidden=true;
 const mobile=matchMedia('(max-width: 720px)'),tablet=matchMedia('(max-width: 1000px)');
 let index=0;
 const prev=$('#home-review-prev'),next=$('#home-review-next'),position=$('#home-review-position');
 function render(){
 const size=mobile.matches?1:tablet.matches?2:3;
 const pages=Math.ceil(rows.length/size);index=Math.min(index,pages-1);
 grid.replaceChildren();
 for(const x of rows.slice(index*size,(index+1)*size)){
 const e=archiveRecords.find(y=>y.id===x.eventId);
 const card=el('article',null,'home-review-card');
 card.append(el('p',x.topic||'수강 후기','review-tag'),el('blockquote',x.excerpt));
 const footer=el('div',null,'home-review-card-foot');
 footer.append(el('p',x.attribution||'세미나 참여자'),el('p',e.city+' · '+e.title,'note'),link('후기 상세 보기',url('reviews','?event='+encodeURIComponent(x.eventId)+'&review='+encodeURIComponent(x.id)),'text-link'));
 card.append(footer);grid.append(card);
 }
 controls.hidden=pages<=1;prev.disabled=index===0;next.disabled=index>=pages-1;
 position.textContent=(index+1)+' / '+pages;
 }
 prev.addEventListener('click',()=>{index=Math.max(0,index-1);render()});
 next.addEventListener('click',()=>{index++;render()});
 for(const mq of [mobile,tablet]){if(mq.addEventListener)mq.addEventListener('change',()=>{index=0;render()});else mq.addListener(()=>{index=0;render()})}
 render();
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
 if(p.pending)detail.append(el('p','세부 커리큘럼은 확인 후 안내합니다.','note'));
 const related=[...past,...future].filter(x=>p.match.split('|').some(s=>x[2].includes(s)));
 if(related.length){const disclosure=el('details',null,'program-related');disclosure.append(el('summary','관련 세미나 '+related.length+'건'));const list=el('div',null,'related-events');events(list,related.slice().reverse());disclosure.append(list);detail.append(disclosure)}
 const actions=el('div',null,'program-actions');
 const next=upcomingEvents().find(x=>p.match.split('|').some(s=>x[2].includes(s)));
 if(next){const route=eventUrl(scheduleMeta[next[0]].id);const upcoming=link('',route,'program-upcoming');upcoming.append(el('span','다가오는 교육','program-upcoming-label'),el('strong',next[0]+' · '+next[1]),el('span',next[2]),el('span','교육 내용과 참여 안내','program-upcoming-link'));detail.prepend(upcoming);}
 if(archiveRecords.some(x=>x.program===p.id))actions.append(link('교육 이력 보기',url('archive','?program='+p.id),'text-link'));
 if(p.id==='ems')actions.append(link('수강 후기 보기',url('reviews','?event=busan-ems-1123'),'text-link'));
 detail.append(actions);card.append(intro,detail);root.append(card);
 }
 const target=location.hash.slice(1);
 if(/^program-[a-z]+$/.test(target)){const node=document.getElementById(target);if(node)requestAnimationFrame(()=>node.scrollIntoView({block:'start'}))}
}
const reviewRows=(Array.isArray(window.GGM_PUBLIC_REVIEWS)?window.GGM_PUBLIC_REVIEWS:[]).filter(x=>x&&x.approved===true&&x.id&&x.excerpt&&archiveRecords.some(e=>e.id===x.eventId));
function setupDialog(dialog,close,restore){close.addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>{const target=restore();if(target&&document.contains(target))target.focus({preventScroll:true})});dialog.addEventListener('click',e=>{if(e.target===dialog){const rect=dialog.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close()}})}
function initArchive(){
 const root=$('#history'),filters=$('#filters'),years=$('#archive-year'),ps=$('#archive-program'),search=$('#archive-search'),count=$('#archive-count');
 if(!root||!filters||!years||!ps||!search||!count)return;
 const params=new URLSearchParams(location.search);
 const legacyEvent=archiveRecords.find(x=>x.id===params.get('event'));
 if(legacyEvent){location.replace(eventUrl(legacyEvent.id));return}
 const cities=['전체',...new Set(archiveRecords.map(x=>x.city))];
 let city=cities.includes(params.get('city'))?params.get('city'):'전체';
 let view=params.get('view')==='list'?'list':'grid';
 for(const p of programs){const o=el('option',p.name);o.value=p.id;ps.append(o)}
 if(programs.some(p=>p.id===params.get('program')))ps.value=params.get('program');
 if([...years.options].some(x=>x.value===params.get('year')))years.value=params.get('year');
 search.value=(params.get('q')||'').slice(0,120);search.maxLength=120;
 const gridButton=$('#archive-grid'),listButton=$('#archive-list'),shareStatus=$('#archive-share-status');
 function filterUrl(){
  const next=new URL(location.href);
  const values={city:city==='전체'?'':city,program:ps.value,year:years.value,q:search.value.trim(),view:view==='list'?'list':''};
  for(const [key,value] of Object.entries(values)){if(value)next.searchParams.set(key,value);else next.searchParams.delete(key)}
  return next;
 }
 function syncControls(){
  for(const b of filters.children)b.setAttribute('aria-pressed',String(b.textContent===city));
  gridButton.setAttribute('aria-pressed',String(view==='grid'));listButton.setAttribute('aria-pressed',String(view==='list'));
 }
 function reset(){city='전체';years.value='';ps.value='';search.value='';syncControls();render()}
 function render(){
  const q=search.value.trim().toLocaleLowerCase();
  const rows=archiveRecords.filter(x=>(city==='전체'||x.city===city)&&(!years.value||(years.value==='unknown'?x.year===null:String(x.year)===years.value))&&(!ps.value||x.program===ps.value)&&(!q||[x.title,x.city,x.partner,x.date].join(' ').toLocaleLowerCase().includes(q))).slice().reverse();
  root.replaceChildren();count.textContent=rows.length+'건의 교육 기록';root.classList.toggle('archive-cards',view==='grid');
  if(shareStatus)shareStatus.replaceChildren();
  const next=filterUrl();if(next.href!==location.href)history.replaceState(history.state,'',next);
  if(!rows.length){const empty=el('div',null,'archive-empty');empty.append(el('h3','조건에 맞는 교육 기록이 없습니다.'),el('p','지역이나 교육 분야를 바꾸거나 검색어를 짧게 입력해 보세요.'),button('필터 초기화',reset,'cta secondary'));root.append(empty);return}
  for(const x of rows){
   const item=link('',eventUrl(x.id),'archive-entry'),date=el('div',null,'archive-date-block'),copy=el('div',null,'archive-copy');
   const program=programs.find(p=>p.id===x.program),art=el('div',null,'archive-cover'),src=x.poster||x.photos[0];
   if(src){const img=el('img');img.src=src;img.alt=x.title+' 현장';img.loading='lazy';art.append(img)}
   else{art.append(el('span',program?program.en:'Seminar','archive-cover-category'),el('strong',x.city==='미확인'?'건강미 세미나':x.city+' 세미나','archive-cover-city'),el('span',x.date,'archive-cover-date'));art.classList.add('archive-cover-text')}
   date.append(el('small',x.year?String(x.year)+' · 잠정':'연도 확인 중'),el('strong',x.date));copy.append(el('p',x.city+(x.partner?' · '+x.partner:''),'archive-city'),el('h3',x.title));if(x.note)copy.append(el('p',x.note,'note'));
   item.setAttribute('aria-label',x.title+' '+x.date+' 상세 보기');item.dataset.eventId=x.id;item.append(art,date,copy,el('span','상세 보기','archive-button'));root.append(item);
  }
 }
 filters.replaceChildren();
 for(const c of cities){const b=button(c,()=>{city=c;syncControls();render()});b.setAttribute('aria-pressed',String(c===city));filters.append(b)}
 for(const select of [years,ps])select.addEventListener('change',render);
 search.addEventListener('input',event=>{if(!event.isComposing)render()});search.addEventListener('compositionend',render);
 for(const [control,mode] of [[gridButton,'grid'],[listButton,'list']])control.addEventListener('click',()=>{view=mode;syncControls();render()});
 $('#archive-reset')?.addEventListener('click',reset);
 $('#archive-share')?.addEventListener('click',()=>{
  const clean=new URL(location.pathname,location.origin),current=filterUrl();
  for(const key of ['city','program','year','q','view']){const value=current.searchParams.get(key);if(value)clean.searchParams.set(key,value)}
  copyAddress(clean.href,shareStatus,'현재 검색 결과의 링크를 복사했습니다.');
 });
 syncControls();render();$('.archive-controls').hidden=false;$('.archive-results-head').hidden=false;
}
function initReviews(){
 const ev=$('#review-event'),topic=$('#review-topic'),list=$('#review-list'),count=$('#review-count'),more=$('#review-more'),dialog=$('#review-dialog'),toolbar=$('.review-toolbar'),search=$('#review-search'),context=$('#review-context');let limit=9,index=0,last=null;
 const requested=new URLSearchParams(location.search).get('event');
 const selectedEvent=archiveRecords.find(e=>e.id===requested);
 function label(x){const e=archiveRecords.find(e=>e.id===x.eventId);return e.city+' · '+e.title+' · '+e.date}
 function showContext(e){context.replaceChildren();context.hidden=!e;if(e){context.append(el('div',e.city+' · '+e.date,'review-context-date'),el('strong',e.title),link('세미나 상세 보기',eventUrl(e.id),'text-link'))}}
 showContext(selectedEvent);
 const insights=$('.review-insights');if(insights)insights.hidden=!!selectedEvent&&selectedEvent.id!=='busan-ems-1123';
 if(!reviewRows.length){list.append(el('div','개별 수강 후기는 원문 및 공개 여부를 확인한 후 순차적으로 게시됩니다.','review-empty'));list.append(link(selectedEvent?'세미나 상세 보기':'세미나 이력 보기',selectedEvent?eventUrl(selectedEvent.id):url('archive'),'text-link'));return}
 toolbar.hidden=false;count.hidden=false;$('#review-search-wrap').hidden=false;
 for(const e of archiveRecords.filter(e=>reviewRows.some(x=>x.eventId===e.id)||e.id===requested)){const o=el('option',e.date+' · '+e.city+' · '+e.title);o.value=e.id;ev.append(o)}
 if(selectedEvent)ev.value=selectedEvent.id;
 for(const t of new Set(reviewRows.map(x=>x.topic).filter(Boolean))){const o=el('option',t);o.value=t;topic.append(o)}
 function openReview(x,trigger){
 last=trigger;const root=$('#review-detail');root.replaceChildren();const title=el('h3','수강생 후기');title.id='review-dialog-title';
 root.append(el('p',x.topic,'review-tag'),title,el('p',label(x),'note'),el('blockquote',x.excerpt,'review-detail-quote'));
 if(x.body&&x.body!==x.excerpt){root.append(el('h4',x.bodyComplete===true?'후기 전문':'추가 후기 발췌'),el('p',x.body,'review-full-text'))}
 root.append(el('p',x.attribution||'세미나 참여자','review-attribution'));
 const images=Array.isArray(x.images)?x.images:[];
 if(images.length){root.append(el('h4','후기 이미지'));const gallery=el('div',null,'review-image-gallery');for(const src of images){if(typeof src!=='string'||!src.trim())continue;const img=el('img');img.src=src;img.alt='공개 동의를 받은 익명 후기 이미지';img.loading='lazy';const a=link('',src,'review-image-link');a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label','후기 이미지 원본 크기로 보기');a.append(img);gallery.append(a)}root.append(gallery)}
 root.append(link('관련 세미나 보기',eventUrl(x.eventId),'text-link'));dialog.showModal()
 }
 setupDialog(dialog,$('#review-close'),()=>last);
 function card(x){const c=el('article',null,'review-card');const header=el('div',null,'review-card-head');header.append(el('span',x.topic||'수강 후기','review-tag'),el('span','“','review-quote-mark'));c.append(header,el('blockquote',x.excerpt));const foot=el('div',null,'review-card-foot');foot.append(el('p',x.attribution||'세미나 참여자','review-attribution'),el('p',label(x),'note'));const b=button(x.bodyComplete===true?'후기 전문 보기':'후기 상세 보기',()=>openReview(x,b),'review-detail-button');foot.append(b);c.append(foot);return c}
 function filtered(){const q=search.value.trim().toLocaleLowerCase();return reviewRows.filter(x=>(!ev.value||x.eventId===ev.value)&&(!topic.value||x.topic===topic.value)&&(!q||[x.excerpt,x.body,x.topic,label(x)].filter(Boolean).join(' ').toLocaleLowerCase().includes(q)))}
 function render(){const rows=filtered();list.replaceChildren();count.textContent='공개 후기 '+rows.length+'건';more.hidden=rows.length<=limit;if(!rows.length){list.append(el('p','선택한 조건에 맞는 후기가 없습니다.','review-empty'));return}for(const x of rows.slice(0,limit))list.append(card(x))}
 let featured=[];
 function feature(){featured=filtered().filter(x=>x.featured).slice(0,6);$('#review-featured').hidden=!featured.length;if(!featured.length)return;index=(index+featured.length)%featured.length;$('#review-highlight').replaceChildren(card(featured[index]));for(const s of ['#review-prev','#review-next'])$(s).disabled=featured.length<2}
 function refresh(){limit=9;index=0;showContext(archiveRecords.find(e=>e.id===ev.value));if(insights)insights.hidden=!!ev.value&&ev.value!=='busan-ems-1123';render();feature()}
 for(const s of [ev,topic])s.addEventListener('change',refresh);search.addEventListener('input',refresh);more.addEventListener('click',()=>{limit+=9;render()});
 $('#review-prev').addEventListener('click',()=>{if(featured.length){index=(index+featured.length-1)%featured.length;feature()}});$('#review-next').addEventListener('click',()=>{if(featured.length){index=(index+1)%featured.length;feature()}});
 refresh();
 const requestedReview=new URLSearchParams(location.search).get('review');
 const direct=reviewRows.find(x=>x.id===requestedReview&&(!requested||x.eventId===requested));
 if(direct)openReview(direct,null);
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
initNav();
if(page==='home')initHome();else if(page==='seminar')initPrograms();else if(page==='archive')initArchive();else if(page==='reviews')initReviews();else if(page==='detail'){const status=$('[data-event-date]');if(status){status.textContent=scheduleState(status.dataset.eventDate.replaceAll('-','.'));if(status.dataset.eventDate<today()){const participation=$('#participation .note');if(participation)participation.textContent='안내된 날짜가 지난 일정입니다. 현재 접수 가능한 교육은 새로운 세미나 일정을 확인해 주세요.';}}initEventSharing();}
})();

