# GANGMI SISTER
독립 세미나 홈페이지 초기 개발판. 목표 도메인: gangmisister.com.
메뉴: 강사 소개 / 세미나 소개 / 세미나 이력 / 후기.
정적 HTML/CSS/JS, 상대 경로 기반. GitHub Pages 설정 및 DNS 연결은 별도 필요.
현재 noindex 설정. 공개 전 강사 프로필, 행사 날짜·연도, 사진 및 후기 이용 동의 검수 필요.
후기 자료 51장 접수(이미지 수, 작성자 수 아님). 부산 EMS 바디케어 11월 23일로 잠정 분류. 공개 저장소이므로 원본 및 미승인 후기 본문은 업로드하지 않음. 연속 캡처 통합 후 승인된 익명 후기만 게시.
청주 11월 30일, 선릉, 중국 심천, 부산 추가 회차는 확인 전 공개 목록에서 제외.
예정 일정은 2026-12-11 기준이며 추후 상태 갱신 필요.

## 사이트 개편
- 메인 / instructor/ / seminar/ / archive/ / reviews/ 독립 페이지 구성. 기존 메인 해시 URL은 해당 페이지로 연결.
- #69829D 교육 브랜드 컬러 고정, 공통 CSS 통합, 헤더·푸터·반응형 레이아웃 및 교육 일정/이력 중심 메인 화면.
- 예정 일자는 서울 시간 기준으로 표시하며 지난 일정은 개최 여부 확인 중으로 표시(자동 개최 완료 처리하지 않음).
- 코드 검수: HTML 상대 경로와 ID, JS 문법, 모의 DOM 기반 모바일 메뉴/교육 상세/이력 필터와 검색/상세 팝업/후기 승인 필터/관리자 초기화 확인. 실제 배포 브라우저 검수는 별도 필요.
- 관리자 기존 JS 문법 오류 수정. 관리자 저장은 여전히 브라우저 로컬 초안이며 Firebase 인증 및 서버 저장은 미연결 상태.
- 실제 프로필 사진, 공식 로고, 세미나 포스터, 공개 동의가 확인된 후기 콘텐츠는 별도 확보 후 반영.

## 2026-12-14 site refinement
- Shared CSS consolidated from approximately 50 KB to 29 KB; main, four content pages, nine seminar detail pages and local editor use the same design revision. Brand identity: symbol + 건강미 세미나; #69829D, 1440px shell, Pretendard.
- Homepage editorial hero, five program entry links, upcoming-only schedule, review section. Program topics and event links visible without expanding accordions; archive cards link directly to detail pages and offer filter reset.
- Local editor imports both 51 capture records and 30 provisional review groups. Groups remain separate from publishable reviews, with source IDs and names preserved as local text. No raw private captures or unapproved review text added to the repository. Firebase live sync is not configured.
- QA: public/admin JS syntax; static IDs and relative file links across 15 HTML pages; mocked DOM for navigation, programs, filters, direct detail/review links, featured review pagination and 30-group import with duplicate prevention. Live browser rendering not verified.
- Outstanding: official instructor portrait, event poster/photos, review publication permission, disputed event dates/years, Firebase authentication and server persistence, launch approval. Keep noindex until launch approval.
