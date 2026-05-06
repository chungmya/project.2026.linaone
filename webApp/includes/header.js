(function () {
  const str = `
                          <div class="header-inner">
        <h1 class="logo">
          <a href="RE_TM0000V.html" aria-label="라이나 TMR 메인으로 이동"><span class="blind">라이나 TMR, 도전하세요</span></a>
        </h1>
        <nav class="gnb" aria-label="메뉴">
          <ul class="gnb-list">
            <li>
              <a href="javascript:void(0);">라이나 TMR</a>
            </li>
            <li>
              <a href="javascript:void(0);">지원 자격</a>
            </li>
            <li>
              <a href="javascript:void(0);">TMR 이야기</a>
            </li>
            <li><a href="javascript:void(0);">지원 방법</a></li>
          </ul>
        </nav>
        <button type="button" class="m_btn_menu"><span class="blind">모바일 메뉴</span></button>
      </div>

      <!-- mobile menu -->
      <div class="mobile-menu" id="mobileMenu" aria-hidden="true">
        <div class="mobile-menu__dim"></div>
        <div class="mobile-menu__panel">
          <div class="mobile-menu__head">
            <a href="javascript:void(0);" aria-label="라이나원 리크루팅 메인으로 이동" class="mobile-menu__logo"><span
                class="mobile-menu__title blind">라이나온 로고</span></a>
            <button type="button" class="mobile-menu__close" aria-label="모바일 메뉴 닫기">
              <span class="blind">메뉴 닫기</span>
            </button>
          </div>

          <nav class="mobile-gnb" aria-label="모바일 메뉴">
            <ul class="mobile-gnb__list">
              <li><a href="javascript:void(0);">라이나 TMR</a></li>
              <li><a href="javascript:void(0);">지원 자격</a></li>
              <li><a href="javascript:void(0);">TMR 이야기</a></li>
              <li><a href="javascript:void(0);">지원 방법</a></li>
            </ul>
          </nav>
        </div>
      </div>
  `;
  document.write(str);
})();
