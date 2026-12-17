'use strict';
const key='ggm-admin-drafts-v1';
const schemas={
registration:{label:'모집 정보 초안',fields:[['title','세미나명','text'],['eventId','세미나 ID','text'],['status','모집 상태',['미정','접수 준비 중','모집 중','모집 마감','개최 완료']],['capacity','정원 (확정 시 숫자로 입력)','text'],['venue','상세 장소 (확정 후 입력)','text'],['fee','교육비 (확정 후 입력)','text'],['registrationUrl','공식 신청 URL (확정 후 입력)','url'],['body','참여 안내 및 참고사항','textarea']]},
profile:{label:'강사 소개',fields:[['title','표기명','text'],['role','직책','text'],['body','소개','textarea']]},
seminars:{label:'세미나 관리',fields:[['title','교육명','text'],['date','날짜','text'],['city','지역','text'],['partner','협력사','text'],['status','상태',['예정','개최 완료','확인 중']],['body','교육 안내','textarea'],['poster','공개 포스터 URL','url']]},
reviewSources:{label:'후기 원본 검수',fields:[['title','검수 자료명','text'],['eventId','세미나 ID (잠정)','text'],['topic','후기 주제','text'],['excerpt','원문 발췌 후보','textarea'],['sourceFile','원본 파일명','text'],['sourceNote','중복 및 맥락 확인 메모','textarea'],['status','검수 상태',['검수 전','원문 확인','중복 확인','보류']]]},
reviewGroups:{label:'후기 묶음 검수',fields:[['title','검수 묶음명','text'],['eventId','세미나 ID (잠정)','text'],['topic','후기 주제','text'],['excerpt','핵심 발췌 후보','textarea'],['body','추가 발췌 내용 (전문 아님)','textarea'],['sourceFiles','원본 파일명 목록','textarea'],['sourceIds','원본 ID 목록','textarea'],['sourceNote','검수 메모','textarea'],['featuredCandidate','대표 후기 후보',['아니오','예']],['status','검수 상태',['검수 전','원문 확인','작성자·중복 확인','공개 동의 확인','보류']]]},
reviews:{label:'후기 관리',fields:[['title','교육명','text'],['eventId','세미나 ID','text'],['topic','후기 주제','text'],['excerpt','핵심 발췌','textarea'],['body','익명 후기 전문','textarea'],['status','검수 상태',['검수 전','원문 확인','공개 동의 확인']]]}
};
const seed={registration:[{id:'register-busan-0111',eventId:'busan-talk-0111',title:'TALK. TOUCH. TECH.',status:'접수 준비 중',capacity:'',venue:'',fee:'',registrationUrl:'',body:'모집 장소·교육비·접수 방법 확인 후 공개'}],profile:[{id:'profile-1',title:'최유하',role:'건강미 스파 대표원장 · 에스테틱 전문 교육',body:''}],seminars:[{id:'profit-0824',title:'상담차트 판독법 + 재생프로그램 실기',date:'08.24 (연도 확인 중)',city:'대구',partner:'프로핏',status:'확인 중'},{id:'profit-0921',title:'상담차트 판독법 + 재생프로그램 실기 2차 앵콜',date:'09.21 (연도 확인 중)',city:'대구',partner:'프로핏',status:'확인 중'},{id:'lcosmetic-1007',title:'엘코스메틱 세미나',date:'2026.10.07 (잠정)',city:'부산',status:'확인 중'},{id:'rici-1020',title:'리시 컴퍼니 세미나',date:'2026.10.20 (잠정)',city:'',status:'확인 중'},{id:'daegu-ems-1102',title:'테라노바 EMS 바디케어 세미나',date:'2026.11.02 (잠정)',city:'대구',status:'확인 중'},{id:'gwangju-1103',title:'상담차트 판독법 + 근막 테크닉',date:'2026.11.03 (잠정)',city:'광주',partner:'뷰티슬림',status:'확인 중'},{id:'busan-ems-1123',title:'테라노바 EMS 바디케어 세미나',date:'2026.11.23 (잠정)',city:'부산',status:'확인 중'},{id:'daegu-skin-1214',title:'문제성 피부 건강미 테크닉',date:'2026.12.14',city:'대구',status:'지난 교육'},{id:'busan-talk-0111',title:'TALK. TOUCH. TECH.',date:'2027.01.11',city:'부산',partner:'L COSMETIC',status:'예정'}],reviews:[],reviewSources:[],reviewGroups:[]};
const $=s=>document.querySelector(s), dialog=$('#editor');let data=structuredClone(seed),tab='seminars',editing=null;
function normalize(x){return x&&typeof x==='object'&&!Array.isArray(x)?{...x,reviewSources:x.reviewSources===undefined?[]:x.reviewSources,reviewGroups:x.reviewGroups===undefined?[]:x.reviewGroups,registration:x.registration===undefined?structuredClone(seed.registration):x.registration}:x}
function valid(x){
 if(!x||typeof x!=='object')return false;
 return Object.keys(schemas).every(k=>{
  const rows=x[k];
  if(!Array.isArray(rows)||!rows.every(v=>v&&typeof v.id==='string'&&typeof v.title==='string'&&Object.values(v).every(a=>typeof a==='string')))return false;
  return new Set(rows.map(v=>v.id)).size===rows.length;
 });
}
try{const stored=normalize(JSON.parse(localStorage.getItem(key)));if(valid(stored))data=stored}catch(e){}
function node(tag,text){const n=document.createElement(tag);n.textContent=text||'';return n}
function say(t){$('#status').textContent=t}
function persist(next){try{localStorage.setItem(key,JSON.stringify(next));data=next;return true}catch(e){say('저장 실패: 브라우저 저장 공간을 확인하세요.');return false}}
function btn(t,fn){const b=node('button',t);b.type='button';b.addEventListener('click',fn);return b}
function render(){const tabs=$('#tabs');tabs.replaceChildren();for(const [k,s] of Object.entries(schemas)){const b=btn(s.label,()=>{tab=k;$('#admin-search-input').value='';render()});b.setAttribute('aria-pressed',String(k===tab));tabs.append(b)}const metrics=$('#metrics');metrics.replaceChildren();for(const [label,n] of [['모집 설정 초안',data.registration.length],['세미나 초안',data.seminars.length],['후기 캡처 검수자료',data.reviewSources.length],['후기 묶음 검수',data.reviewGroups.length],['후기 초안',data.reviews.length]]){const d=node('div');d.className='metric';d.append(node('span',label),node('strong',String(n)));metrics.append(d)}$('#title').textContent=schemas[tab].label;const items=$('#items');items.replaceChildren();const q=$('#admin-search-input').value.trim().toLocaleLowerCase();const rows=data[tab].filter(x=>!q||Object.values(x).join(' ').toLocaleLowerCase().includes(q));if(!rows.length)items.append(node('p',q?'검색 결과가 없습니다.':'등록된 초안이 없습니다.'));for(const x of rows){const d=node('article');d.className='item';const copy=node('div');copy.append(node('strong',x.title),node('p',[x.date,x.city,x.topic,x.status].filter(Boolean).join(' · ')));if(tab==='reviewSources'||tab==='reviewGroups'){copy.append(node('p',x.excerpt||''),node('p',tab==='reviewGroups'?(x.sourceFiles||'').split('\n').filter(Boolean).length+'장 연결 · 대표 후보 '+(x.featuredCandidate||'아니오'):x.sourceFile||''))}const actions=node('div');actions.append(btn('수정',()=>edit(x)),btn('삭제',()=>{if(confirm('이 초안을 삭제할까요?')){const next=structuredClone(data);next[tab]=next[tab].filter(y=>y.id!==x.id);if(persist(next)){render();say('삭제되었습니다.')}}}));d.append(copy,actions);items.append(d)}}
function edit(x){editing=x||null;const fields=$('#fields');fields.replaceChildren();for(const [id,label,type] of schemas[tab].fields){const l=node('label',label);let input;if(Array.isArray(type)){input=node('select');for(const value of type){const o=node('option',value);o.value=value;input.append(o)}}else{input=node(type==='textarea'?'textarea':'input');if(type!=='textarea')input.type=type}input.name=id;if(x&&x[id]!==undefined)input.value=x[id];if(id==='title')input.required=true;l.append(input);fields.append(l)}dialog.showModal()}
$('#add').onclick=()=>edit(null);$('#cancel').onclick=()=>dialog.close();$('#form').onsubmit=e=>{e.preventDefault();const x={...(editing||{}),id:editing?.id||crypto.randomUUID(),...Object.fromEntries(new FormData(e.target))};if(tab==='registration'&&x.registrationUrl){try{const uri=new URL(x.registrationUrl);if(uri.protocol!=='https:')throw Error('Invalid');}catch(e){say('공식 신청 주소는 https:// 로 시작하는 주소만 입력해 주세요.');return}}const next=structuredClone(data);next[tab]=editing?next[tab].map(y=>y.id===x.id?x:y):[...next[tab],x];if(persist(next)){dialog.close();render();say('이 브라우저에 임시 저장되었습니다.')}};
$('#export').onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=node('a');a.href=url;a.download='ggm-drafts.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
$('#import').onchange=async e=>{try{const f=e.target.files[0];if(!f)return;const x=normalize(JSON.parse(await f.text()));if(!valid(x))throw Error();if(confirm('현재 초안을 가져온 파일로 교체할까요?')&&persist(x)){render();say('가져오기 완료')}}catch(err){say('올바른 백업 JSON 파일이 아닙니다.')}finally{e.target.value=''}};
$('#review-source-import').onchange=async e=>{
 try{
  const f=e.target.files[0];if(!f)return;if(f.size>2000000)throw Error('파일 크기 초과');
  const obj=JSON.parse(await f.text());
  const kind=obj.schema==='ggm-review-source-drafts-v1'?'reviewSources':obj.schema==='ggm-review-group-drafts-v1'?'reviewGroups':null;
  if(!kind||!Array.isArray(obj[kind]))throw Error('검수자료 형식 오류');
  const fields=schemas[kind].fields.map(x=>x[0]);
  const rows=obj[kind].map(row=>{
   if(!row||typeof row.id!=='string'||!row.id||typeof row.title!=='string'||!row.title||typeof row.excerpt!=='string')throw Error('필수 값 오류');
   const out={id:row.id};
   for(const field of fields){
    const v=row[field];
    if(kind==='reviewGroups'&&['sourceFiles','sourceIds'].includes(field)){
     if(!Array.isArray(v)||!v.every(x=>typeof x==='string'))throw Error('원본 연결 오류');
     out[field]=v.join('\n');
    }else if(kind==='reviewGroups'&&field==='featuredCandidate'){out[field]=v===true?'예':'아니오'}
    else{if(v!==undefined&&typeof v!=='string')throw Error('잘못된 값');out[field]=v||''}
   }
   out.status='검수 전';return out;
  });
  if(new Set(rows.map(x=>x.id)).size!==rows.length)throw Error('중복 ID');
  const existing=new Set(data[kind].map(x=>x.id)),add=rows.filter(x=>!existing.has(x.id));
  if(!add.length){say('새로 가져올 검수자료가 없습니다. 기존 자료는 유지됩니다.');return}
  const next=structuredClone(data);next[kind].push(...add);
  if(confirm(add.length+'개의 검수자료를 이 브라우저에 추가할까요? 홈페이지에는 게시되지 않습니다.')&&persist(next)){tab=kind;$('#admin-search-input').value='';render();say(add.length+'개 검수자료를 추가했습니다.')}
 }catch(err){say('검수용 JSON 파일 형식을 확인해 주세요.')}
 finally{e.target.value=''}
};
$('#admin-search-input').addEventListener('input',render);
render();
