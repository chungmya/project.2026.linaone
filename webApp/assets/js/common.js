// common JS

document.addEventListener('DOMContentLoaded', function () {
  console.log('common loaded');
  initAccordion();
  initMobileMenu();
  initFooterDropdown();
  initInputClear();
  initFloatingCta();
  initTermsAccordion();
  selectComplete();
  initScrollMotion();
  toggleModal();
  playVideo();
});

// 현재 스크롤 위치 구하기
function getScrollY() {
  return window.scrollY || document.documentElement.scrollTop;
}

// ****modal****
(function () {
  let lastFocusedEl = null;
  let openedId = null;

  function getWrap(id) {
    return document.getElementById(id);
  }

  function getModalRoot(wrapEl) {
    // wrap(#SampleModal)의 상위 .modal 찾기
    return wrapEl?.closest('[data-modal]') || wrapEl?.closest('.modal');
  }

  function lockScroll() {
    // 간단 스크롤 락 (퍼블용)
    document.body.style.overflow = 'hidden';
  }

  function unlockScroll() {
    document.body.style.overflow = '';
  }

  function open({ id } = {}) {
    const wrap = getWrap(id);
    if (!wrap) {
      console.warn('[POPUP.modal.open] modal id not found:', id);
      return;
    }

    const modalRoot = getModalRoot(wrap);
    if (!modalRoot) {
      console.warn('[POPUP.modal.open] .modal root not found for:', id);
      return;
    }

    // 다른 모달이 열려 있으면 닫고 열기(겹침 방지)
    if (openedId && openedId !== id) close({ id: openedId });

    openedId = id;
    lastFocusedEl = document.activeElement;

    // show
    modalRoot.classList.add('is-open');
    modalRoot.style.display = 'block';

    // 접근성: 포커스 이동
    // 닫기 버튼 있으면 그걸로, 없으면 wrap 자체로
    const closeBtn = modalRoot.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
    else {
      wrap.setAttribute('tabindex', '-1');
      wrap.focus();
    }

    lockScroll();
  }

  function close({ id } = {}) {
    const wrap = getWrap(id);
    if (!wrap) return;

    const modalRoot = getModalRoot(wrap);
    if (!modalRoot) return;

    // hide
    modalRoot.classList.remove('is-open');
    modalRoot.style.display = 'none';

    unlockScroll();

    // 포커스 복귀
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }

    lastFocusedEl = null;
    openedId = null;
  }

  // dim 클릭 닫기 + 내부 클릭은 무시
  document.addEventListener('click', (e) => {
    const dim = e.target.closest('[data-modal-dim]');
    if (!dim) return;

    const modalRoot = dim.closest('[data-modal]') || dim.closest('.modal');
    if (!modalRoot) return;

    // 현재 열린 모달 wrap id 찾기
    const wrap = modalRoot.querySelector('.modal-wrap[id]');
    if (!wrap) return;

    close({ id: wrap.id });
  });

  // ESC 닫기 (열려 있을 때만)
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!openedId) return;
    close({ id: openedId });
  });

  // 전역 노출 (onclick 그대로 사용 가능)
  window.POPUP = window.POPUP || {};
  window.POPUP.modal = { open, close };
})();

// ****accordion***
function initAccordion() {
  const buttons = document.querySelectorAll('.accordion-button');
  buttons.forEach((btn) => {
    btn.addEventListener('click', function () {
      const item = this.closest('.accordion-item');
      const body = item.querySelector('.accordion-collapse');
      const isOpen = item.classList.contains('open');

      // 다른 아코디언 닫기
      document.querySelectorAll('.accordion-item').forEach((el) => {
        el.classList.remove('open');
        const collapse = el.querySelector('.accordion-collapse');
        if (collapse) collapse.style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('open');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });
}

// ****mobile-menu****
function initMobileMenu() {
  const menuBtn = document.querySelector('.m_btn_menu');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileMenuClose = document.querySelector('.mobile-menu__close');
  const mobileMenuDim = document.querySelector('.mobile-menu__dim');
  const mobileMenuPanel = document.querySelector('.mobile-menu__panel');

  if (!menuBtn || !mobileMenu || !mobileMenuPanel) return;

  let isAnimating = false;

  const openMenu = () => {
    if (isAnimating) return;

    mobileMenu.classList.remove('is-closing');
    mobileMenu.classList.add('is-open');
    menuBtn.setAttribute('aria-expanded', 'true');
    mobileMenu.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    if (isAnimating || !mobileMenu.classList.contains('is-open')) return;

    isAnimating = true;
    mobileMenu.classList.add('is-closing');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';

    const handleTransitionEnd = (e) => {
      if (e.target !== mobileMenuPanel) return;
      if (e.propertyName !== 'transform') return;

      mobileMenu.classList.remove('is-open');
      mobileMenu.classList.remove('is-closing');
      mobileMenu.setAttribute('aria-hidden', 'true');
      menuBtn.focus();

      isAnimating = false;
      mobileMenuPanel.removeEventListener('transitionend', handleTransitionEnd);
    };

    mobileMenuPanel.addEventListener('transitionend', handleTransitionEnd);
  };

  menuBtn.addEventListener('click', openMenu);

  if (mobileMenuClose) {
    mobileMenuClose.addEventListener('click', closeMenu);
  }

  if (mobileMenuDim) {
    mobileMenuDim.addEventListener('click', closeMenu);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
      closeMenu();
    }
  });
}

// ****drop down box****
function initFooterDropdown() {
  const dropdowns = document.querySelectorAll('[data-dropdown]');

  dropdowns.forEach((dropdown) => {
    const button = dropdown.querySelector('.family_site__btn');
    const list = dropdown.querySelector('.family_site__list');

    if (!button || !list) return;

    const open = () => {
      dropdown.classList.add('is-open');
      button.setAttribute('aria-expanded', 'true'); //스크린 리더용
      list.hidden = false;
    };
    const close = () => {
      dropdown.classList.remove('is-open');
      button.setAttribute('aria-expanded', 'false'); //스크린 리더용
      list.hidden = true;
    };

    button.addEventListener('click', () => {
      const isOpen = dropdown.classList.contains('is-open');
      if (isOpen) close();
      else open();
    });

    //바깥 클릭하면 닫기
    document.addEventListener('click', (e) => {
      if (!dropdown.contains(e.target)) {
        close();
      }
    });

    //ESC누르면 닫기
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        close();
      }
    });
  });
}

// ****input clear btn****
function initInputClear() {
  const clearInputs = document.querySelectorAll('.form-input.clear');

  clearInputs.forEach((wrap) => {
    const input = wrap.querySelector('input');
    const clearBtn = wrap.querySelector('.btn-clear');

    if (!input || !clearBtn) return;

    input.addEventListener('input', () => {
      if (input.value.trim().length > 0) {
        wrap.classList.add('has-value');
      } else {
        wrap.classList.remove('has-value');
      }
    });

    clearBtn.addEventListener('click', () => {
      input.value = '';
      wrap.classList.remove('has-value');
      input.focus();
    });
  });
}

// *** select completed ***
function selectComplete() {
  const selects = document.querySelectorAll('.custom-select');

  selects.forEach((sel) => {
    // sel(매개변수)과 내부 변수명을 통일해야 합니다.
    const label = sel.querySelector('.select-label');
    const options = sel.querySelectorAll('.select-options li');

    // 1. 라벨 클릭 시 목록 토글
    label.addEventListener('click', (e) => {
      // 클릭 시 이벤트 전파 방지 (window 클릭 이벤트와 충돌 방지)
      e.stopPropagation();

      // 열려 있는 다른 셀렉트 박스들은 닫기
      selects.forEach((other) => {
        if (other !== sel) other.classList.remove('active');
      });

      sel.classList.toggle('active');
    });

    // 2. 옵션 선택 시
    options.forEach((option) => {
      option.addEventListener('click', () => {
        const selectedValue = option.innerText; // 또는 option.dataset.value

        // 텍스트 교체 및 is-selected 클래스 추가
        label.textContent = selectedValue;
        label.classList.add('is-selected');

        // 목록 닫기
        sel.classList.remove('active');
      });
    });
  });

  // 3. 외부 클릭 시 목록 닫기 (함수 내부나 외부에 한 번만 선언)
  window.addEventListener('click', (e) => {
    if (!e.target.closest('.custom-select')) {
      selects.forEach((s) => s.classList.remove('active'));
    }
  });
}

// ****floating cta ****
function initFloatingCta() {
  const hero = document.querySelector('.hero');
  const floating = document.getElementById('floating-cta');

  if (!hero || !floating) return;

  const defaultBottom = window.innerWidth <= 767 ? 30 : 50;

  function updateFloatingCta() {
    const heroRect = hero.getBoundingClientRect();
    const heroHeight = heroRect.height;
    const heroBottom = heroRect.bottom;

    const isHalfHidden = heroBottom < heroHeight * 0.3; // 30% 지점 → floating 표시
    const isReduced = heroBottom < heroHeight * 0.2; // 80% 지점 (100% - 20% = 0.2) → 버튼 축소

    /* 1. hero 30% 안에 있으면 숨김 */
    if (!isHalfHidden) {
      floating.classList.remove('is-active', 'is-reduce');
      floating.style.bottom = `${defaultBottom}px`;
      return;
    }

    /* 2. hero 30% 지났으면 표시 */
    floating.classList.add('is-active');

    /* 3. hero 80% 지났으면 버튼 축소 */
    if (isReduced) {
      floating.classList.add('is-reduce');
    } else {
      floating.classList.remove('is-reduce');
    }
  }

  let ticking = false;

  function onScrollOrResize() {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateFloatingCta();
        ticking = false;
      });
      ticking = true;
    }
  }

  updateFloatingCta();
  window.addEventListener('scroll', onScrollOrResize, { passive: true });
  window.addEventListener('resize', onScrollOrResize);
}

// ****initTermsAccordion 약관 동의****
function initTermsAccordion() {
  const toggleButtons = document.querySelectorAll('.terms-toggle');

  toggleButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const isExpanded = button.getAttribute('aria-expanded') === 'true';
      const panelId = button.getAttribute('aria-controls');
      const panel = document.getElementById(panelId);

      if (isExpanded) {
        // 닫기
        button.setAttribute('aria-expanded', 'false');
        panel.hidden = true;
      } else {
        // 열기
        button.setAttribute('aria-expanded', 'true');
        panel.hidden = false;
        panel.focus(); // tabindex="-1"은 HTML에 이미 있으므로 생략 가능
      }
    });
  });
}

// modal 바닥 페이지 스크롤 막기
function toggleModal(modal, isOpen) {
  if (isOpen) {
    scrollY = window.scrollY;

    document.body.classList.add('modal-open');
    document.documentElement.classList.add('modal-open');

    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = '100%';

    modal.classList.add('is-open');
  } else {
    document.body.classList.remove('modal-open');
    document.documentElement.classList.remove('modal-open');

    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.width = '';

    window.scrollTo(0, scrollY);

    modal.classList.remove('is-open');
  }
}

/* ========================================================================================
섹션 스크롤 애니메이션
=========================================================================================== */
function initScrollMotion() {
  const motionEls = document.querySelectorAll('.motion');
  const motionGroups = document.querySelectorAll('.motion-group.stagger');

  if (!motionEls.length && !motionGroups.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -10% 0px',
    threshold: 0.15,
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add('is-show');
      obs.unobserve(entry.target);
    });
  }, observerOptions);

  motionEls.forEach((el) => {
    observer.observe(el);
  });

  motionGroups.forEach((group) => {
    const items = group.querySelectorAll('.motion-item');

    const groupObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        items.forEach((item) => item.classList.add('is-show'));
        obs.unobserve(entry.target);
      });
    }, observerOptions);

    groupObserver.observe(group);
  });
}

/* ======================================================================================
인터뷰 영상
=======================================================================================*/
function playVideo(button) {
  const media = button.closest('.story-media');
  const player = media.querySelector('.story-player');
  const url = media.dataset.videoUrl;

  player.innerHTML = `
      <iframe
        src="${url}${url.includes('?') ? '&' : '?'}autoplay=1&mute=1&rel=0"
        title="유튜브 영상 플레이어"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen>
      </iframe>
    `;

  button.style.display = 'none';
  player.hidden = false;
}
