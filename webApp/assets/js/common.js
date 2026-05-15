// common JS

document.addEventListener('DOMContentLoaded', function () {
  console.log('common loaded');
  initAccordion();
  initMobileMenu();
  initInputClear();
  initFloatingCta();
  initTermsAgreement();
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
  let removeFocusTrap = null;

  function getWrap(id) {
    return document.getElementById(id);
  }

  function getModalRoot(wrapEl) {
    return wrapEl?.closest('[data-modal]') || wrapEl?.closest('.modal');
  }

  function lockScroll() {
    document.body.style.overflow = 'hidden';
  }

  function unlockScroll() {
    document.body.style.overflow = '';
  }

  function getFocusableElements(container) {
    const selectors = [
      'a[href]',
      'button:not([disabled]):not([aria-hidden="true"])',
      'input:not([disabled]):not([type="hidden"])',
      'select:not([disabled])',
      'textarea:not([disabled])',
      '[tabindex]:not([tabindex="-1"])',
    ].join(',');

    return [...container.querySelectorAll(selectors)].filter((el) => {
      return !el.hidden && el.offsetParent !== null;
    });
  }

  function setFocusTrap(container) {
    function onKeydown(e) {
      if (e.key !== 'Tab') return;

      const focusableEls = getFocusableElements(container);

      // 포커스 가능한 요소가 없으면 wrap에 머무르게
      if (!focusableEls.length) {
        e.preventDefault();
        container.focus();
        return;
      }

      const firstEl = focusableEls[0];
      const lastEl = focusableEls[focusableEls.length - 1];
      const activeEl = document.activeElement;

      if (e.shiftKey) {
        if (activeEl === firstEl || activeEl === container) {
          e.preventDefault();
          lastEl.focus();
        }
      } else {
        if (activeEl === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    }

    container.addEventListener('keydown', onKeydown);

    return function cleanup() {
      container.removeEventListener('keydown', onKeydown);
    };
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

    // 다른 모달 열려 있으면 닫기
    if (openedId && openedId !== id) {
      close({ id: openedId });
    }

    openedId = id;
    lastFocusedEl = document.activeElement;

    modalRoot.classList.add('is-open');
    modalRoot.style.display = 'block';

    // wrap 자체도 포커스 받을 수 있게
    wrap.setAttribute('tabindex', '-1');

    // 포커스 트랩 시작
    removeFocusTrap = setFocusTrap(wrap);

    const title = wrap.querySelector('.modal-title');

    if (title) {
      title.setAttribute('tabindex', '-1');
    }

    const focusTarget =
      wrap.querySelector(
        'input:not([disabled]), select:not([disabled]), textarea:not([disabled])'
      ) ||
      title ||
      wrap;

    lockScroll();
  }

  function close({ id } = {}) {
    const wrap = getWrap(id);
    if (!wrap) return;

    const modalRoot = getModalRoot(wrap);
    if (!modalRoot) return;

    modalRoot.classList.remove('is-open');
    modalRoot.style.display = 'none';

    if (removeFocusTrap) {
      removeFocusTrap();
      removeFocusTrap = null;
    }

    unlockScroll();

    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }

    lastFocusedEl = null;
    openedId = null;
  }

  // dim 클릭 시 닫기
  document.addEventListener('click', (e) => {
    const dim = e.target.closest('[data-modal-dim]');
    if (!dim) return;

    const modalRoot = dim.closest('[data-modal]') || dim.closest('.modal');
    if (!modalRoot) return;

    const wrap = modalRoot.querySelector('.modal-wrap[id]');
    if (!wrap) return;

    close({ id: wrap.id });
  });

  // ESC 닫기
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!openedId) return;

    close({ id: openedId });
  });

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

  // breakpoint 변경 시 즉시 초기화
  const resetMenu = () => {
    mobileMenu.classList.remove('is-open', 'is-closing');
    mobileMenu.setAttribute('aria-hidden', 'true');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    isAnimating = false;
  };

  const pcMediaQuery = window.matchMedia('(min-width: 767px)');

  const handleBreakpointChange = (e) => {
    if (e.matches) {
      resetMenu();
    }
  };
  pcMediaQuery.addEventListener('change', handleBreakpointChange);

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

// ****input clear btn****
function initInputClear() {
  const clearInputs = document.querySelectorAll('.form-input.form-clear');

  clearInputs.forEach((wrap) => {
    const input = wrap.querySelector('input');
    const clearBtn = wrap.querySelector('.btn-clear');

    if (!input || !clearBtn) return;

    input.addEventListener('focus', () => {
      wrap.classList.add('is-focus');
    });

    input.addEventListener('blur', () => {
      setTimeout(() => {
        wrap.classList.remove('is-focus');
      }, 100);
    });

    clearBtn.addEventListener('mousedown', (e) => {
      e.preventDefault();
    });

    clearBtn.addEventListener('click', () => {
      input.value = '';
      input.focus();

      // 다시 입력 가능하도록 포커스 상태 유지
      wrap.classList.add('is-focus');
    });
  });
}

initInputClear();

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
function initTermsAgreement() {
  const termsWrap = document.querySelector('.terms-wrap');
  if (!termsWrap) return;

  const allCheck = termsWrap.querySelector('.js-terms-all');
  const checks = Array.from(termsWrap.querySelectorAll('.js-terms-check'));
  const requiredChecks = checks.filter(
    (check) => check.dataset.required === 'true'
  );
  const applyBtn = termsWrap.querySelector('.apply-btn');
  const toggleButtons = termsWrap.querySelectorAll('.terms-toggle');

  function updateAllCheckState() {
    const checkedCount = checks.filter((check) => check.checked).length;

    allCheck.checked = checkedCount === checks.length;
    allCheck.indeterminate = checkedCount > 0 && checkedCount < checks.length;
  }

  function updateApplyButton() {
    const isRequiredChecked = requiredChecks.every((check) => check.checked);

    if (applyBtn) {
      applyBtn.disabled = !isRequiredChecked;
    }
  }

  function updateState() {
    updateAllCheckState();
    updateApplyButton();
  }

  allCheck.addEventListener('change', () => {
    checks.forEach((check) => {
      check.checked = allCheck.checked;
    });

    allCheck.indeterminate = false;
    updateApplyButton();
  });

  checks.forEach((check) => {
    check.addEventListener('change', updateState);
  });

  toggleButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const panelId = button.getAttribute('aria-controls');
      const panel = document.getElementById(panelId);
      const isExpanded = button.getAttribute('aria-expanded') === 'true';

      button.setAttribute('aria-expanded', String(!isExpanded));

      if (panel) {
        panel.hidden = isExpanded;
      }
    });
  });

  updateState();
}

// modal 바닥 페이지 스크롤 막기
function toggleModal(modal, isOpen) {
  if (!modal) return false;

  if (isOpen) {
    document.body.classList.add('modal-open');
    document.documentElement.classList.add('modal-open');
    modal.classList.add('is-open');
  } else {
    document.body.classList.remove('modal-open');
    document.documentElement.classList.remove('modal-open');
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
  if (!button) return false;

  const media = button.closest('.story-media');
  const player = media.querySelector('.story-player');
  const url = media.dataset.videoUrl;

  player.innerHTML = `
      <iframe
        src="${url}${url.includes('?') ? '&' : '?'}autoplay=1&mute=1&rel=0"
        title="유튜브 영상 플레이어"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen>
      </iframe>
    `;

  button.style.display = 'none';
  player.hidden = false;
}
