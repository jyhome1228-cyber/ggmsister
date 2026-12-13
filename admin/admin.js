'use strict';
const key='ggm-admin-drafts-v1';
const schemas={
profile:{label:'강사 소개',fields:[['title','표기명','text'],['role','직책','text'],['body','소개','textarea']]},
seminars:{label:'세미나 관리',fields:[['title','교육명','text'],['date','날짜','text'],['city','지역','text'],['partner','협력사','text'],['status','상태',['예정','개최 완료','확인 중']],['body','교육 안내','textarea'],['poster','공개 포스터 URL','url']]},
reviews:{label:'후기 관리',fields:[['title','교육명','text'],['eventId','세미나 ID','text'],['topic','후기 주제','text'],['excerpt','핵심 발췌','textarea'],['body','익명 후기 전문','textarea'],['status','검수 상태',['검수 전','원문 확인','공개 동의 확인']]]}
};
const seed={profile:[{id:'profile-1',title:'강미언니',role:'건강미 이사 · 에스테틱 교육 강사',body:''}],seminars:[{id:'profit-0824',title:'상담차트 판독법 + 재생프로그램 실기',date:'08.24 (연도 확인 중)',city:'대구',partner:'프로핏',status:'확인 중'},{id:'profit-0921',title:'상담차트 판독법 + 재생프로그램 실기 2차 앵콜',date:'09.21 (연도 확인 중)',city:'대구',partner:'프로핏',status:'확인 중'},{id:'lcosmetic-1007',title:'엘코스메틱 세미나',date:'2026.10.07 (잠정)',city:'부산',status:'확인 중'},{id:'rici-1020',title:'리시 컴퍼니 세미나',date:'2026.10.20 (잠정)',city:'',status:'확인 중'},{id:'daegu-ems-1102',title:'테라노바 EMS 바디케어 세미나',date:'2026.11.02 (잠정)',city:'대구',status:'확인 중'},{id:'gwangju-1103',title:'상담차트 판독법 + 근막 테크닉',date:'2026.11.03 (잠정)',city:'광주',partner:'뷰티슬림',status:'확인 중'},{id:'busan-ems-1123',title:'테라노바 EMS 바디케어 세미나',date:'2026.11.23 (잠정)',city:'부산',status:'확인 중'},{id:'daegu-skin-1214',title:'문제성 피부 건강미 테크닉',date:'2026.12.14',city:'대구',status:'예정'},{id:'busan-talk-0111',title:'TALK. TOUCH. TECH.',date:'2027.01.11',city:'부산',partner:'L COSMETIC',status:'예정'}],reviews:[]};
const $=s=>document.querySelector(s), dialog=$('#editor');let data=structuredClone(seed),tab='seminars',editing=null;
function valid(x){
 if(!x||typeof x!=='object')return false;
 return Object.keys(schemas).every(k=>{
  const rows=x[k];
  if(!Array.isArray(rows)||!rows.every(v=>v&&typeof v.id==='string'&&typeof v.title==='string'&&Object.values(v).every(a=>typeof a==='string')))return false;
  return new Set(rows.map(v=>v.id)).size===rows.length;
 });
}
try{const stored=JSON.parse(localStorage.getItem(key));if(valid(stored))data=stored}catch(e){}
function node(tag,text){const n=document.createElement(tag);n.textContent=text||'';return n}
function say(t){$('#status').textContent=t}
function persist(next){try{localStorage.setItem(key,JSON.stringify(next));data=next;return true}catch(e){say('저장 실패: 브라우저 저장 공간을 확인하세요.');return false}}
function btn(t,fn){const b=node('button',t);b.type='button';b.addEventListener('click',fn);return b}
function render(){const tabs=$('#tabs');tabs.replaceChildren();for(const [k,s] of Object.entries(schemas)){const b=btn(s.label,()=>{tab=k;render()});b.setAttribute('aria-pressed',String(k===tab));tabs.append(b)}const metrics=$('#metrics');metrics.replaceChildren();for(const [label,n] of [['세미나 초안',data.seminars.length],['확보 후기 이미지',51],['후기 초안',data.reviews.length]]){const d=node('div');d.className='metric';d.append(node('span',label),node('strong',String(n)));metrics.append(d)}$('#title').textContent=schemas[tab].label;const items=$('#items');items.replaceChildren();if(!data[tab].length)items.append(node('p','등록된 초안이 없습니다.'));for(const x of data[tab]){const d=node('article');d.className='item';const copy=node('div');copy.append(node('strong',x.title),node('p',[x.date,x.city,x.status].filter(Boolean).join(' · ')));const actions=node('div');actions.append(btn('수정',()=>edit(x)),btn('삭제',()=>{if(confirm('이 초안을 삭제할까요?')){const next=structuredClone(data);next[tab]=next[tab].filter(y=>y.id!==x.id);if(persist(next)){render();say('삭제되었습니다.')}}}));d.append(copy,actions);items.append(d)}}
function edit(x){editing=x||null;const fields=$('#fields');fields.replaceChildren();for(const [id,label,type] of schemas[tab].fields){const l=node('label',label);let input;if(Array.isArray(type)){input=node('select');for(const value of type){const o=node('option',value);o.value=value;input.append(o)}}else{input=node(type==='textarea'?'textarea':'input');if(type!=='textarea')input.type=type}input.name=id;if(x&&x[id]!==undefined)input.value=x[id];if(id==='title')input.required=true;l.append(input);fields.append(l)}dialog.showModal()}
$('#add').onclick=()=>edit(null);$('#cancel').onclick=()=>dialog.close();$('#form').onsubmit=e=>{e.preventDefault();const x={id:editing?.id||crypto.randomUUID(),...Object.fromEntries(new FormData(e.target))};const next=structuredClone(data);next[tab]=editing?next[tab].map(y=>y.id===x.id?x:y):[...next[tab],x];if(persist(next)){dialog.close();render();say('이 브라우저에 임시 저장되었습니다.')}};
$('#export').onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=node('a');a.href=url;a.download='ggm-drafts.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
$('#import').onchange=async e=>{try{const f=e.target.files[0];if(!f)return;const x=JSON.parse(await f.text());if(!valid(x))throw Error();if(confirm('현재 초안을 가져온 파일로 교체할까요?')&&persist(x)){render();say('가져오기 완료')}}catch(err){say('올바른 백업 JSON 파일이 아닙니다.')}finally{e.target.value=''}};
render();