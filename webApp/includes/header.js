(function () {
  const header = document.querySelector('#header');

  if (!header) return;

  const str = `
    <div class="header-inner">
      <h1 class="logo">
        <a href="javascript:void(0);" aria-label="라이나Go 메인으로 이동">
          <span class="blind">라이나Go 로고</span>
        </a>
      </h1>

      <nav class="gnb" aria-label="주요 메뉴">
        <ul class="gnb-list">
          <li data-menu="tmr">
            <a href="javascript:void(0);">라이나 TMR</a>
          </li>
          <li data-menu="career">
            <a href="javascript:void(0);">지원 자격</a>
          </li>
          <li data-menu="story">
            <a href="javascript:void(0);">TMR 이야기</a>
          </li>
          <li data-menu="apply">
            <a href="javascript:void(0);">지원 방법</a>
          </li>
        </ul>
      </nav>

      <button type="button" class="m_btn_menu">
        <span class="blind">모바일 메뉴</span>
      </button>
    </div>

    <div class="mobile-menu" id="mobileMenu" aria-hidden="true">
      <div class="mobile-menu__dim"></div>

      <div class="mobile-menu__panel">
        <div class="mobile-menu__head">
          <a href="javascript:void(0);" aria-label="라이나Go 메인으로 이동" class="mobile-menu__logo">
            <span class="mobile-menu__title blind">라이나Go 로고</span>
          </a>

          <button type="button" class="mobile-menu__close" aria-label="모바일 메뉴 닫기">
            <span class="blind">메뉴 닫기</span>
          </button>
        </div>

        <nav class="mobile-gnb" aria-label="모바일 주요 메뉴">
          <ul class="mobile-gnb__list">
            <li data-menu="tmr">
              <a href="javascript:void(0);">라이나 TMR</a>
            </li>
            <li data-menu="career">
              <a href="javascript:void(0);">지원 자격</a>
            </li>
            <li data-menu="story">
              <a href="javascript:void(0);">TMR 이야기</a>
            </li>
            <li data-menu="apply">
              <a href="javascript:void(0);">지원 방법</a>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  `;

  header.innerHTML = str;

  const page = document.body.dataset.page;

  if (page) {
    document.querySelectorAll(`[data-menu="${page}"]`).forEach(function (item) {
      item.classList.add('active');

      const link = item.querySelector('a');

      if (link) {
        link.setAttribute('aria-current', 'page');
      }
    });
  }
})();
