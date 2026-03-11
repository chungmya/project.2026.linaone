(function () {
  const str = `
        <div class="header-inner">
        <h1 class="logo">
          <a href="/" aria-label="라이나원 리크루팅 메인으로 이동"><span class="blind">라이나원ONE TMR</span></a>
        </h1>
        <nav class="gnb" aria-label="메뉴">
          <ul class="gnb-list">
            <li>
              <a href="#">LinaOne</a>
            </li>
            <li>
              <a href="#">TMR스토리</a>
            </li>
            <li>
              <a href="#">전국센터</a>
            </li>
            <li><a href="#">커뮤니티</a></li>
          </ul>
        </nav>
        <button type="button" class="m_btn_menu"><span class="blind">모바일 메뉴</span></button>
      </div>

      <div class="mobile-menu" id="mobileMenu" aria-hidden="true">
        <div class="mobile-menu__dim"></div>
        <div class="mobile-menu__panel">
          <div class="mobile-menu__head">
            <strong class="mobile-menu__title">메뉴</strong>
            <button type="button" class="mobile-menu__close" aria-label="모바일 메뉴 닫기">
              <span class="blind">메뉴 닫기</span>
            </button>
          </div>

          <nav class="mobile-gnb" aria-label="모바일 메뉴">
            <ul class="mobile-gnb__list">
              <li><a href="#">LinaOne</a></li>
              <li><a href="#">TMR스토리</a></li>
              <li><a href="#">전국센터</a></li>
              <li><a href="#">커뮤니티</a></li>
            </ul>
          </nav>
        </div>
      </div>
  `;
  document.write(str);
})();
