'use strict';
(()=>{
const form=document.getElementById('corporate-form');
if(!form)return;
const preview=document.getElementById('corporate-brief');
const brief=document.getElementById('corporate-brief-text');
const error=document.getElementById('corporate-error');
const status=document.getElementById('corporate-copy-status');
const firstEmail=form.querySelector('[name=email]');
const firstPhone=form.querySelector('[name=phone]');
const checked=name=>[...form.querySelectorAll('[name="'+name+'"]:checked')].map(el=>el.value);
const text=(fd,name)=>String(fd.get(name)||'').trim();
const normal=v=>v||'협의';
function validate(){
 error.hidden=true;
 if(!form.reportValidity())return false;
 if(!firstEmail.value.trim()&&!firstPhone.value.trim()){
  error.textContent='이메일이나 전화번호 중 하나를 입력해 주세요.';
  error.hidden=false;
  firstEmail.focus();
  return false;
 }
 if(!checked('topics').length){
  error.textContent='관심 있는 교육 주제를 하나 이상 선택해 주세요.';
  error.hidden=false;
  form.querySelector('[name=topics]').focus();
  return false;
 }
 return true;
}
function getBrief(){
 const fd=new FormData(form);
 const topics=checked('topics');
 const days=checked('days');
 const lines=[
  '[건강미 세미나 | 기업·단체 맞춤 교육 제안서]',
  '',
  '기업·기관명: '+text(fd,'organization'),
  '기관 유형: '+normal(text(fd,'organizationType')),
  '담당자: '+text(fd,'contactName'),
  '부서·직책: '+normal(text(fd,'contactRole')),
  '이메일: '+normal(text(fd,'email')),
  '전화번호: '+normal(text(fd,'phone')),
  '',
  '[희망 교육 내용]',
  '교육 주제: '+topics.join(', '),
  '교육 대상: '+normal(text(fd,'audience')),
  '참석 인원: '+normal(text(fd,'participants')),
  '',
  '[희망 일정 및 운영 조건]',
  '희망 요일: '+(days.length?days.join(', '):'협의'),
  '희망 시작 날짜: '+normal(text(fd,'preferredDate')),
  '희망 시간대: '+normal(text(fd,'timeSlot')),
  '교육 시간: '+normal(text(fd,'duration')),
  '희망 지역: '+normal(text(fd,'region')),
  '진행 형태: '+normal(text(fd,'format')),
  '예상 예산: '+normal(text(fd,'budget')),
  '',
  '[교육 목적 및 요청사항]',
  text(fd,'details')||'추가 요청사항 없음',
  '',
  '※ 작성용 초안입니다. 온라인 접수 또는 상담 신청이 완료된 것이 아닙니다.'
 ];
 return lines.join('\n');
}
form.addEventListener('submit',event=>{
 event.preventDefault();
 if(!validate())return;
 brief.value=getBrief();
 preview.hidden=false;
 status.textContent='초안을 생성했습니다. 서버로 전송되거나 저장되지 않았습니다.';
 preview.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
});
document.getElementById('corporate-copy').addEventListener('click',async()=>{
 const content=brief.value;
 if(!content)return;
 try{
  await navigator.clipboard.writeText(content);
  status.textContent='제안 내용을 복사했습니다. 아직 접수된 것은 아닙니다.';
 }catch(e){
  brief.focus();
  brief.select();
  status.textContent='자동 복사가 허용되지 않았습니다. 선택된 내용을 직접 복사해 주세요.';
 }
});
document.getElementById('corporate-edit').addEventListener('click',()=>form.scrollIntoView({behavior:'smooth',block:'start'}));
document.getElementById('corporate-clear').addEventListener('click',()=>{
 form.reset();error.hidden=true;error.textContent='';preview.hidden=true;brief.value='';status.textContent='';
 form.querySelector('input').focus();
});
})();
