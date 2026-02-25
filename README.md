linaone-recruiting 프로젝트 구조

- pages/: 실제 페이지 HTML
- includes/: 공통 헤더/푸터/모달
- guide/: 팀 퍼블 가이드
- assets/: css/js/images/fonts 등

HTML/CSS/JS로 퍼블리싱할 때 이 구조를 사용하세요.


assets/css/common.css : reset + 변수(브레이크포인트) + base + layout 틀 + 유틸
assets/css/components/* : 버튼/폼/탭/모달/리스트/배너 등 컴포넌트
assets/css/pages/*.css : 페이지 특이한 것만 (메인 배너 배경, 어드민 테이블 폭 등)