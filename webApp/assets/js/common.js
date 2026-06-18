// common JS
document.addEventListener('DOMContentLoaded', function () {
  console.log('common loaded');
  initMobileMenu();
  initInputClear();
  initAccordion(); //FAQ 아코디언
  initTermsAgreement(); //약관 동의 아코디언
  initSelectCustom(); //커스텀 셀렉트 박스
  initModalScroll(); // 모달 바닥페이지 스크롤 막기
  initScrollMotion(); //스크롤 애니메이션
  initVideoPlayer(); //인터뷰 영상
});

/* ===============================
 현재 스크롤 위치 구하기
=============================== */
function getScrollY() {
  return window.scrollY || document.documentElement.scrollTop;
}

/* ===============================
  modal
=============================== */
(function () {
  //모달 상태
  let lastFocusedEl = null;
  let openedId = null;
  let removeFocusTrap = null;

  function getWrap(id) {
    return document.getElementById(id);
  }

  function getModalRoot(wrap) {
    return wrap && (wrap.closest('[data-modal]') || wrap.closest('.modal'));
  }

  // 포커스 가능한 요소들 구하기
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

      // 포커스 가능한 요소가 없으면 wrap에 머무르게
      if (!container.contains(document.activeElement)) {
        e.preventDefault();
        getFocusableElements(container)[0]?.focus() || container.focus();
        return;
      }

      const focusableEls = getFocusableElements(container);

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

  // 스크롤 잠금
  function lockScroll() {
    const scrollY = window.scrollY;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = '100%';
    document.body.dataset.scrollY = scrollY;
  }

  // 스크롤 해제
  function unlockScroll() {
    const scrollY = document.body.dataset.scrollY || 0;
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.width = '';
    window.scrollTo(0, parseInt(scrollY));
    delete document.body.dataset.scrollY;
  }

  //모달창 열기
  function open(options) {
    const id = options && options.id;
    const wrap = getWrap(id);
    const modal = getModalRoot(wrap);

    if (!wrap || !modal) return;

    if (openedId && openedId !== id) {
      close({ id: openedId });
    }

    openedId = id;
    lastFocusedEl = document.activeElement;

    modal.classList.add('is-open');
    modal.style.display = 'block';
    lockScroll();

    wrap.setAttribute('tabindex', '-1');
    removeFocusTrap = setFocusTrap(wrap);

    const title = wrap.querySelector('.modal-title');
    const focusTarget =
      wrap.querySelector('input, select, textarea') || title || wrap;

    requestAnimationFrame(function () {
      focusTarget.focus();
    });
  }

  function close(options) {
    const id = options && options.id;
    const wrap = getWrap(id);
    const modal = getModalRoot(wrap);

    if (!wrap || !modal) return;

    modal.classList.remove('is-open');
    modal.style.display = 'none';

    removeFocusTrap && removeFocusTrap();
    removeFocusTrap = null;

    unlockScroll();

    lastFocusedEl && lastFocusedEl.focus && lastFocusedEl.focus();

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
  window.POPUP.modal = { open: open, close: close };
})();

/* ===============================
  mobile menu
=============================== */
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

  function closeMenu() {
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
  }

  // breakpoint 변경 시 즉시 초기화
  function resetMenu() {
    mobileMenu.classList.remove('is-open', 'is-closing');
    mobileMenu.setAttribute('aria-hidden', 'true');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    isAnimating = false;
  }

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

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
      closeMenu();
    }
  });
}

/* ===============================
  input clear btn
=============================== */
function initInputClear() {
  const clearInputs = document.querySelectorAll('.form-input.form-clear');

  clearInputs.forEach(function (wrap) {
    const input = wrap.querySelector('input');
    const clearBtn = wrap.querySelector('.btn-clear');

    if (!input || !clearBtn) return;

    // form-clear 내부로 포커스가 들어오면 버튼 보이기
    wrap.addEventListener('focusin', function () {
      wrap.classList.add('is-focus');
    });

    // form-clear 밖으로 포커스가 완전히 나갔을 때만 버튼 숨기기
    wrap.addEventListener('focusout', function () {
      setTimeout(function () {
        !wrap.contains(document.activeElement) &&
          wrap.classList.remove('is-focus');
      }, 0);
    });

    clearBtn.addEventListener('click', function () {
      input.value = '';
      input.focus();
      wrap.classList.add('is-focus');
      input.dispatchEvent(new Event('input', { bubbles: true })); // input 이벤트를 쓰는 검증/상태 스크립트가 있다면 같이 갱신
    });
  });
}

/* ===============================
  custom selectbox
=============================== */
function initSelectCustom() {
  const selects = document.querySelectorAll('.custom-select');

  selects.forEach(function (sel) {
    const label = sel.querySelector('.select-label');
    const options = sel.querySelectorAll('.select-options button');

    // 셀렉트 열기
    function openSelect() {
      sel.classList.add('active');
    }

    // 셀렉트 닫기
    function closeSelect() {
      sel.classList.remove('active');
    }

    // 옵션 선택
    function selectOption(option) {
      label.textContent = option.dataset.value || option.textContent;
      label.classList.add('is-selected');
      closeSelect();
      label.focus(); // 선택 후 다시 버튼으로 포커스 이동
    }

    // 포커스 빠지면 닫기
    sel.addEventListener('focusout', function (e) {
      !sel.contains(e.relatedTarget) && closeSelect();
    });

    label.addEventListener('click', function (e) {
      e.stopPropagation();

      // 다른 셀렉트 닫기
      selects.forEach(function (other) {
        other !== sel && other.classList.remove('active');
      });

      sel.classList.contains('active') ? closeSelect() : openSelect();
    });

    // label 키보드
    label.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
        e.preventDefault();
        openSelect();
        options[0] && options[0].focus();
      }
    });

    // 옵션 이벤트
    options.forEach(function (option, idx) {
      option.addEventListener('click', function (e) {
        e.stopPropagation();
        selectOption(option);
      });

      option.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectOption(option);
        } else if (e.key === 'Escape') {
          e.preventDefault();
          closeSelect();
          label.focus();
        } else if (e.key === 'ArrowDown') {
          // ↓ 다음
          e.preventDefault();
          options[idx + 1] && options[idx + 1].focus();
        } else if (e.key === 'ArrowUp') {
          // ↑ 이전
          e.preventDefault();
          options[idx - 1] && options[idx - 1].focus();
        }
      });
    });
  });

  // 외부 클릭되면, 닫기
  window.addEventListener('click', function (e) {
    !e.target.closest('.custom-select') &&
      document.querySelectorAll('.custom-select').forEach(function (sel) {
        sel.classList.remove('active');
      });
  });
}

/* ===============================
FAQ accordion
=============================== */
function initAccordion() {
  const buttons = document.querySelectorAll('.accordion-button');

  buttons.forEach(function (btn) {
    const item = btn.closest('.accordion-item');
    const panelId = btn.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;

    // 초기 상태 세팅
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', '내용 펼치기');
    panel && (panel.hidden = true);

    // uat반영이후
    // 0618 패널 크기 변화 감지 → 열려있을 때만 maxHeight 재계산
    if (panel) {
      const ro = new ResizeObserver(function () {
        if (btn.getAttribute('aria-expanded') === 'true') {
          panel.style.maxHeight = panel.scrollHeight + 'px';
        }
      });
      ro.observe(panel);
    }

    btn.addEventListener('click', function () {
      const isOpen = btn.getAttribute('aria-expanded') === 'true';

      // 전체 닫기
      buttons.forEach(function (otherBtn) {
        const otherPanelId = otherBtn.getAttribute('aria-controls');
        const otherPanel = otherPanelId
          ? document.getElementById(otherPanelId)
          : null;

        otherBtn.closest('.accordion-item').classList.remove('open');
        otherBtn.setAttribute('aria-expanded', 'false');
        otherBtn.setAttribute('aria-label', '내용 펼치기');

        if (otherPanel) {
          otherPanel.style.maxHeight = null;
          otherPanel.hidden = true;
        }
      });

      // 현재 열기
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        btn.setAttribute('aria-label', '내용 닫기');

        if (panel) {
          panel.hidden = false;
          panel.style.maxHeight = panel.scrollHeight + 'px';
        }
      }
    });
  });
}

/* ===============================
  약관 동의 아코디언
=============================== */
function initTermsAgreement() {
  const termsWrap = document.querySelector('.terms-wrap');
  if (!termsWrap) return;

  const allCheck = termsWrap.querySelector('.js-terms-all');
  const checks = Array.from(termsWrap.querySelectorAll('.js-terms-check'));
  const requiredChecks = checks.filter(function (check) {
    return check.dataset.required === 'true';
  });
  const applyBtn = termsWrap.querySelector('.apply-btn');
  const toggleButtons = termsWrap.querySelectorAll('.terms-toggle');
  const checkLabels = termsWrap.querySelectorAll('.chk label');

  // 전체 동의 상태 업데이트
  function updateAllCheckState() {
    if (!allCheck) return;
    const checkedCount = checks.filter(function (check) {
      return check.checked;
    }).length;
    allCheck.checked = checkedCount === checks.length;
    allCheck.indeterminate = checkedCount > 0 && checkedCount < checks.length;
  }

  // 신청 버튼 활성화 업데이트
  function updateApplyButton() {
    const isRequiredChecked = requiredChecks.every(function (check) {
      return check.checked;
    });
    applyBtn && (applyBtn.disabled = !isRequiredChecked);
  }

  function updateState() {
    updateAllCheckState();
    updateApplyButton();
  }

  // 전체 동의
  if (allCheck) {
    allCheck.addEventListener('change', function () {
      checks.forEach(function (check) {
        check.checked = allCheck.checked;
      });
      allCheck.indeterminate = false;
      updateApplyButton();
    });
  }

  // 개별 체크박스 상태 변경
  checks.forEach(function (check) {
    check.addEventListener('change', updateState);
  });

  // label에 포커스 후 Enter 눌렀을 때 체크/해제
  checkLabels.forEach(function (label) {
    const inputId = label.getAttribute('for');
    const input = inputId ? document.getElementById(inputId) : null;
    if (!input) return;

    label.setAttribute('tabindex', '0');
    label.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      input.checked = !input.checked;
      input.dispatchEvent(new Event('change', { bubbles: true }));
    });
  });

  // 약관 토글 펼치기 / 닫기
  toggleButtons.forEach(function (button) {
    const panelId = button.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;
    if (!panel) return;

    // 초기 상태
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', '내용 펼치기');
    panel.hidden = true;

    button.addEventListener('click', function () {
      const isOpen = button.getAttribute('aria-expanded') === 'true';
      const next = !isOpen;

      //상태 변경
      button.setAttribute('aria-expanded', String(next));
      button.setAttribute('aria-label', next ? '내용 닫기' : '내용 펼치기');
      panel.hidden = !next;

      //열릴 때 포커스 이동
      if (next) {
        const body = panel.querySelector('.terms-accordion-body');
        body &&
          requestAnimationFrame(function () {
            body.focus();
          });
      }
    });
  });

  updateState();
}

/* ===============================
  modal 바닥 페이지 스크롤 막기
=============================== */
function initModalScroll(modal, isOpen) {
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

/* ===============================
  섹션 스크롤 애니메이션
=============================== */
function initScrollMotion() {
  const motionEls = document.querySelectorAll('.motion');
  const motionGroups = document.querySelectorAll('.motion-group.stagger');

  if (!motionEls.length && !motionGroups.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -10% 0px',
    threshold: 0.15,
  };

  const observer = new IntersectionObserver(function (entries, obs) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-show');
      obs.unobserve(entry.target);
    });
  }, observerOptions);

  motionEls.forEach(function (el) {
    observer.observe(el);
  });

  motionGroups.forEach(function (group) {
    const items = group.querySelectorAll('.motion-item');

    const groupObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        items.forEach(function (item) {
          item.classList.add('is-show');
        });
        obs.unobserve(entry.target);
      });
    }, observerOptions);

    groupObserver.observe(group);
  });
}

/* ===============================
  인터뷰 영상
=============================== */
function initVideoPlayer(button) {
  if (!button) return false;

  const media = button.closest('.story-media');
  const player = media.querySelector('.story-player');
  const url = media.dataset.videoUrl;
  const videoTitle = media.dataset.videoTitle || '유튜브 인터뷰 영상'; // 영상 제목. 없을 경우 기본값 지정

  player.innerHTML = `
      <iframe
        src="${url}${url.includes('?') ? '&' : '?'}autoplay=1&mute=1&rel=0"
        title="${videoTitle}"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen>
      </iframe>
    `;

  button.style.display = 'none';
  player.hidden = false;
  player.querySelector('iframe').focus();
}
