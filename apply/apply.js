'use strict';
(()=>{
const copy=document.getElementById('apply-copy');const status=document.getElementById('apply-copy-status');
if(!copy||!status)return;
const message='건강미 세미나 참여 안내\\nTALK. TOUCH. TECH.\\n2027년 1월 11일 (월) 11:00–17:00\\n지역: 부산\\n상세 장소·교육비·공식 신청처: 확인 후 안내\\nhttps://gangmisister.com/events/busan-talk-0111/';
copy.addEventListener('click',async()=>{
 try{await navigator.clipboard.writeText(message);status.textContent='일정 안내 문구를 복사했습니다. 신청 접수는 완료되지 않았습니다.'}
 catch(e){status.textContent='복사할 수 없습니다. 위 일정과 세미나 상세 링크를 이용해 주세요.'}
});
})();
