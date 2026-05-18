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
  updateA11yText();
});

// 현재 스크롤 위치 구하기
function getScrollY() {
  return window.scrollY || document.documentElement.scrollTop;
}

// ****modal****
(function () {
  //모달 상태를
  let lastFocusedEl = null;
  let openedId = null;
  let removeFocusTrap = null;

  function getWrap(id) {
    return document.getElementById(id);
  }

  function getModalRoot(wrapEl) {
    return wrapEl?.closest('[data-modal]') || wrapEl?.closest('.modal');
  }

  //모달 열었을때 바닥 페이지 스크롤 막기
  function lockScroll() {
    document.body.style.overflow = 'hidden';
  }

  function unlockScroll() {
    document.body.style.overflow = '';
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

  //모달창 열기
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

    // 포커스 트랩 시작 모달창 내부에서 Tab키로 포커스 이동이 순환되도록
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

    requestAnimationFrame(() => {
      focusTarget.focus();
    });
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

    // form-clear 내부로 포커스가 들어오면 버튼 보이기
    wrap.addEventListener('focusin', () => {
      wrap.classList.add('is-focus');
    });

    // form-clear 밖으로 포커스가 완전히 나갔을 때만 버튼 숨기기
    wrap.addEventListener('focusout', () => {
      setTimeout(() => {
        if (!wrap.contains(document.activeElement)) {
          wrap.classList.remove('is-focus');
        }
      }, 0);
    });

    clearBtn.addEventListener('click', () => {
      input.value = '';
      input.focus();

      wrap.classList.add('is-focus');

      // input 이벤트를 쓰는 검증/상태 스크립트가 있다면 같이 갱신
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
  });
}

// *** select completed ***
function selectComplete() {
  const selects = document.querySelectorAll('.custom-select');

  selects.forEach((sel) => {
    const label = sel.querySelector('.select-label');
    const options = sel.querySelectorAll('.select-options li');

    // 처음에는 옵션 li가 Tab으로 잡히지 않게
    options.forEach((option) => {
      option.setAttribute('tabindex', '-1');
    });

    // 셀렉트 열기
    function openSelect() {
      sel.classList.add('active');

      options.forEach((option) => {
        option.setAttribute('tabindex', '0');
      });
    }

    // 셀렉트 닫기
    function closeSelect() {
      sel.classList.remove('active');

      options.forEach((option) => {
        option.setAttribute('tabindex', '-1');
      });
    }

    //탭키로 옵션 영역 벗어나면 옵션 닫기
    sel.addEventListener('focusout', (e) => {
      const nextFocus = e.relatedTarget;

      if (!sel.contains(nextFocus)) {
        closeSelect();
      }
    });

    // 옵션 선택
    function selectOption(option) {
      const selectedValue = option.dataset.value || option.innerText;

      label.textContent = selectedValue;
      label.classList.add('is-selected');

      closeSelect();

      // 선택 후 다시 버튼으로 포커스 이동
      label.focus();
    }

    // 버튼 클릭 시 열기 / 닫기
    label.addEventListener('click', (e) => {
      e.stopPropagation();

      const isOpen = sel.classList.contains('active');

      // 열려 있는 다른 셀렉트 박스들은 닫기
      selects.forEach((other) => {
        if (other !== sel) {
          other.classList.remove('active');

          other.querySelectorAll('.select-options li').forEach((option) => {
            option.setAttribute('tabindex', '-1');
          });
        }
      });

      if (isOpen) {
        closeSelect();
      } else {
        openSelect();
      }
    });

    // 버튼에서 Enter / Space 눌렀을 때 열기
    label.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;

      e.preventDefault();

      const isOpen = sel.classList.contains('active');

      if (isOpen) {
        closeSelect();
      } else {
        openSelect();
        options[0]?.focus();
      }
    });

    // 옵션 선택 시
    options.forEach((option) => {
      option.addEventListener('click', (e) => {
        e.stopPropagation();
        selectOption(option);
      });

      // li에서 Enter / Space로 선택
      option.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectOption(option);
        }

        // ESC 누르면 닫고 버튼으로 복귀
        if (e.key === 'Escape') {
          e.preventDefault();
          closeSelect();
          label.focus();
        }
      });
    });
  });

  // 외부 클릭 시 목록 닫기
  window.addEventListener('click', (e) => {
    if (!e.target.closest('.custom-select')) {
      selects.forEach((sel) => {
        sel.classList.remove('active');

        sel.querySelectorAll('.select-options li').forEach((option) => {
          option.setAttribute('tabindex', '-1');
        });
      });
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

// ****accordion***
function initAccordion() {
  const buttons = document.querySelectorAll('.accordion-button');

  buttons.forEach((btn) => {
    const item = btn.closest('.accordion-item');
    const panelId = btn.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;

    // 초기 상태 세팅
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', '내용 펼치기');
    if (panel) panel.hidden = true;

    btn.addEventListener('click', () => {
      const isOpen = btn.getAttribute('aria-expanded') === 'true';

      // 전체 닫기
      buttons.forEach((otherBtn) => {
        const otherItem = otherBtn.closest('.accordion-item');
        const otherPanelId = otherBtn.getAttribute('aria-controls');
        const otherPanel = otherPanelId
          ? document.getElementById(otherPanelId)
          : null;

        otherItem.classList.remove('open');

        if (otherPanel) {
          otherPanel.style.maxHeight = null;
          otherPanel.hidden = true;
        }

        otherBtn.setAttribute('aria-expanded', 'false');
        otherBtn.setAttribute('aria-label', '내용 펼치기');
      });

      // 현재 것 열기
      if (!isOpen) {
        item.classList.add('open');

        if (panel) {
          panel.hidden = false;
          panel.style.maxHeight = panel.scrollHeight + 'px';
        }

        btn.setAttribute('aria-expanded', 'true');
        btn.setAttribute('aria-label', '내용 닫기');
      }
    });
  });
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
  const checkLabels = termsWrap.querySelectorAll('.chk label');

  // 전체 동의 상태 업데이트
  function updateAllCheckState() {
    if (!allCheck) return;

    const checkedCount = checks.filter((check) => check.checked).length;

    allCheck.checked = checkedCount === checks.length;
    allCheck.indeterminate = checkedCount > 0 && checkedCount < checks.length;
  }

  // 신청 버튼 활성화 업데이트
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

  // 전체 동의
  if (allCheck) {
    allCheck.addEventListener('change', () => {
      checks.forEach((check) => {
        check.checked = allCheck.checked;
      });

      allCheck.indeterminate = false;
      updateApplyButton();
    });
  }

  // 개별 체크박스 상태 변경
  checks.forEach((check) => {
    check.addEventListener('change', updateState);
  });

  // label에 포커스 후 Enter 눌렀을 때 체크/해제
  checkLabels.forEach((label) => {
    const inputId = label.getAttribute('for');
    const input = inputId ? document.getElementById(inputId) : null;

    if (!input) return;

    // label도 Tab 포커스 가능하게
    label.setAttribute('tabindex', '0');

    label.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;

      e.preventDefault();
      input.checked = !input.checked;

      // 기존 change 이벤트가 실행되도록 강제 발생
      input.dispatchEvent(new Event('change', { bubbles: true }));
    });
  });

  // 약관 토글 펼치기 / 닫기
  toggleButtons.forEach((button) => {
    const panelId = button.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;

    if (!panel) return;

    // 👉 초기 상태
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', '내용 펼치기');
    panel.hidden = true;

    button.addEventListener('click', () => {
      const isOpen = button.getAttribute('aria-expanded') === 'true';
      const next = !isOpen;

      // 👉 상태 변경
      button.setAttribute('aria-expanded', String(next));
      button.setAttribute('aria-label', next ? '내용 닫기' : '내용 펼치기');
      panel.hidden = !next;

      // 👉 열릴 때 포커스 이동
      if (next) {
        const body = panel.querySelector('.terms-accordion-body');

        if (body) {
          requestAnimationFrame(() => {
            body.focus();
          });
        }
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

  // 영상 제목. 없을 경우 기본값 지정
  const videoTitle = media.dataset.videoTitle || '유튜브 인터뷰 영상';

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
