// common JS
document.addEventListener('DOMContentLoaded', function () {
  console.log('common loaded');

  initAccordion();
  initTabs();
  initMobileMenu();
  initFooterDropdown();
  initInputClear();
  // initFloatingButton();
  initFloatingCta();
  initTermsAccordion();
  initAbTest();
  graphBarAni();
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

// ****tab****
function initTabs() {
  const tabRoots = document.querySelectorAll('[data-cust-tabs]');

  tabRoots.forEach((root) => {
    const mainTabButtons = root.querySelectorAll('.tab__main .tab-btn');
    const mainTabPanels = root.querySelectorAll(':scope > .tab-panel');

    // 메인 탭 활성화
    function activateMainTab(targetId) {
      mainTabButtons.forEach((button) => {
        const li = button.closest('li');
        const isActive = button.dataset.tabTarget === targetId;

        button.setAttribute('aria-selected', String(isActive));
        if (li) li.classList.toggle('is-active', isActive);
      });

      mainTabPanels.forEach((panel) => {
        const isActive = panel.id === targetId;
        panel.classList.toggle('is-active', isActive);
        panel.hidden = !isActive;
      });
    }

    // 서브 탭 활성화
    function activateSubTab(subRoot, targetId) {
      const subTabButtons = subRoot.querySelectorAll('.tab-pill');
      const subTabPanels = subRoot.querySelectorAll('.subtab-panel');

      subTabButtons.forEach((button) => {
        const li = button.closest('li');
        const isActive = button.dataset.tabTarget === targetId;

        button.setAttribute('aria-selected', String(isActive));
        if (li) li.classList.toggle('is-active', isActive);
      });

      subTabPanels.forEach((panel) => {
        const isActive = panel.id === targetId;
        panel.classList.toggle('is-active', isActive);
        panel.hidden = !isActive;
      });
    }

    // 메인 탭 이벤트
    mainTabButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const targetId = button.dataset.tabTarget;
        activateMainTab(targetId);
      });
    });

    // 각 메인 패널 안의 서브 탭 이벤트
    mainTabPanels.forEach((panel) => {
      const subRoot = panel.querySelector('.tab__sub');
      if (!subRoot) return;

      const subTabButtons = subRoot.querySelectorAll('.tab-pill');

      subTabButtons.forEach((button) => {
        button.addEventListener('click', () => {
          const targetId = button.dataset.tabTarget;
          activateSubTab(subRoot, targetId);
        });
      });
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
  const selects = document.querySelectorAll('select');

  selects.forEach((sel) => {
    // 초기 상태 체크
    if (sel.value) {
      sel.classList.add('is-selected');
    }

    sel.addEventListener('change', () => {
      if (sel.value) {
        sel.classList.add('is-selected');
      } else {
        sel.classList.remove('is-selected');
      }
    });
  });
}

// ****floating cta ****
function initFloatingCta() {
  const hero = document.querySelector('.hero');
  const heroCta = document.querySelector('.hero__cta');
  const floating = document.getElementById('floating-cta');
  const footer = document.querySelector('.footer');
  const scrollBtn = document.querySelector('.scroll-down');

  if (!hero || !heroCta || !floating) return;

  const SCROLL_SHRINK_OFFSET = 120; // floating 노출 후 추가로 얼마나 스크롤하면 축소할지

  function toggleFloatingCta() {
    const heroRect = hero.getBoundingClientRect();
    const footerRect = footer ? footer.getBoundingClientRect() : null;

    const heroBottom = heroRect.bottom;
    const floatingHeight = floating.offsetHeight || 80;
    const defaultBottom = window.innerWidth <= 767 ? 20 : 60;

    /* 1) hero가 화면 아래로 완전히 벗어나면 floating 노출 */
    const isHeroOut = heroBottom <= 0;

    if (isHeroOut) {
      heroCta.classList.add('is-hidden');
      floating.classList.add('is-active');
      floating.setAttribute('aria-hidden', 'false');
      scrollBtn?.classList.add('is-hidden');
    } else {
      heroCta.classList.remove('is-hidden');
      floating.classList.remove('is-active');
      floating.style.bottom = `${defaultBottom}px`;
      floating.setAttribute('aria-hidden', 'true');
      scrollBtn?.classList.remove('is-hidden');
      return;
    }

    /* 2) hero를 벗어난 뒤 조금 더 스크롤하면 축소 */
    if (Math.abs(heroBottom) > SCROLL_SHRINK_OFFSET) {
    } else {
      floating.classList.remove('is-scroll');
    }

    /* 3) footer와 겹치지 않게 위로 밀기 */
    if (footerRect) {
      const overlap = window.innerHeight - footerRect.top + defaultBottom;

      if (overlap > 0) {
        floating.style.bottom = `${defaultBottom + overlap}px`;
      } else {
        floating.style.bottom = `${defaultBottom}px`;
      }
    }
  }

  let ticking = false;

  function onScrollOrResize() {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        toggleFloatingCta();
        ticking = false;
      });
      ticking = true;
    }
  }

  toggleFloatingCta();
  window.addEventListener('scroll', onScrollOrResize, { passive: true });
  window.addEventListener('resize', onScrollOrResize);
}

// ****initTermsAccordion****
function initTermsAccordion() {
  const items = document.querySelectorAll('.terms-check-item');

  items.forEach((item) => {
    const head = item.querySelector('.terms-check-head');
    const toggleBtn = item.querySelector('.terms-toggle');
    const checkbox = item.querySelector('input[type="checkbox"]');
    const label = item.querySelector('label');
    const panelId = toggleBtn?.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;

    if (!head || !toggleBtn || !panel) return;

    function openAccordion() {
      item.classList.add('is-open');
      toggleBtn.classList.add('is-open');
      toggleBtn.setAttribute('aria-expanded', 'true');
      panel.hidden = false;
    }

    function closeAccordion() {
      item.classList.remove('is-open');
      toggleBtn.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
      panel.hidden = true;
    }

    function toggleAccordion() {
      const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      if (isExpanded) closeAccordion();
      else openAccordion();
    }

    // 화살표 버튼 클릭
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleAccordion();
    });

    // 헤더 전체 클릭
    head.addEventListener('click', (e) => {
      const isCheckbox = checkbox && checkbox.contains(e.target);
      const isLabel = label && label.contains(e.target);
      const isButton = toggleBtn.contains(e.target);

      // 체크박스/라벨/버튼은 각자 동작하게 두기
      if (isCheckbox || isLabel || isButton) return;

      toggleAccordion();
    });
  });
}

// ****ab test page****
function initAbTest() {
  const testWrap = document.querySelector('.test-page');

  if (!testWrap) return;

  // 더미 데이터
  const questionList = [
    {
      question: '평소 당신의 스타일을 알려주세요.',
      optionA: '사람들과 어울리는 게 좋다',
      optionB: '혼자만의 시간이 더 좋다',
    },
    {
      question: '새로운 일을 시작할 때 당신은?',
      optionA: '일단 해보면서 배운다',
      optionB: '충분히 알아보고 시작한다',
    },
    {
      question: '휴일에는 보통 어떻게 보내나요?',
      optionA: '밖에서 활동적으로 보낸다',
      optionB: '집에서 편하게 쉰다',
    },
  ];

  let currentIndex = 0;
  const answerList = []; //a/b 선택된 옵션값 여기에 저장

  const title = testWrap.querySelector('.tit'); //질문 제목
  const current = testWrap.querySelector('.current'); //현재 번호
  const total = testWrap.querySelector('.total'); //전체 갯수
  const progress = testWrap.querySelector('.processing'); // 진행률 바
  const buttons = testWrap.querySelectorAll('.option-btn'); // A/B버튼

  function renderQuestion() {
    const currentQuestion = questionList[currentIndex];

    //진행률 계산(퍼센트)
    const progressValue = Math.round(
      ((currentIndex + 1) / questionList.length) * 100
    );
    if (!currentQuestion) return;

    title.textContent = currentQuestion.question;
    current.textContent = currentIndex + 1;
    total.textContent = `/${questionList.length}`;

    //a/b테스트 질문 텍스트 업데이트
    buttons[0].querySelector('.option-text').textContent =
      currentQuestion.optionA;
    buttons[1].querySelector('.option-text').textContent =
      currentQuestion.optionB;

    progress.style.width = `${progressValue}%`;
    progress.setAttribute('aria-valuenow', progressValue);
  }

  function nextQuestion(answer) {
    answerList.push(answer);
    currentIndex += 1;

    if (currentIndex < questionList.length) {
      renderQuestion();
    } else {
      showResult();
    }
  }

  function showResult() {
    console.log('선택 결과:', answerList);

    title.textContent = '심리테스트가 완료되었습니다.';
    current.textContent = questionList.length;
    total.textContent = `/${questionList.length}`;

    progress.style.width = '100%';
    progress.setAttribute('aria-valuenow', 100);

    buttons[0].querySelector('.option-text').textContent = '결과 보기';
    buttons[1].querySelector('.option-text').textContent = '다시 하기';

    buttons[0].setAttribute('data-action', 'result');
    buttons[1].setAttribute('data-action', 'reset');
  }

  function resetTest() {
    currentIndex = 0;
    answerList.length = 0;

    buttons[0].removeAttribute('data-action');
    buttons[1].removeAttribute('data-action');

    renderQuestion();
  }

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const action = button.getAttribute('data-action');

      if (action === 'result') {
        alert('결과 페이지 또는 결과 모달 연결 예정');
        return;
      }

      if (action === 'reset') {
        resetTest();
        return;
      }

      nextQuestion(button.dataset.answer);
    });
  });

  renderQuestion();
}

/* ========================================================================================
애니메이션
=========================================================================================== */

/* 막대 그래프 스크롤 진입 애니메이션  */
function graphBarAni() {
  const bars = document.querySelectorAll('.income-chart__bar');
  if (!bars.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          /* 각 막대에 약간의 딜레이를 줘서 순차적으로 올라오게 */
          bars.forEach((bar, i) => {
            setTimeout(() => bar.classList.add('is-animated'), i * 150);
          });
          observer.disconnect();
        }
      });
    },
    { threshold: 0.3 }
  );

  observer.observe(document.querySelector('.income-chart'));
}

//*** 애니메이션 *****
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

document.addEventListener('DOMContentLoaded', initScrollMotion);
