/**
 * floating-cta--typeB 스크롤 제어
 *
 * PC / 태블릿:
 * hero 완전히 벗어남 → .is-reduced 추가
 *
 * 모바일:
 * hero 절반 지나면 → .is-reduced 추가
 */
(function () {
  const cta = document.getElementById('floating-cta--typeB');
  const heroSection = document.querySelector('.hero');
  const sectionHead = document.querySelector('.section-head--with-floating');

  if (!cta || !heroSection) return;

  const mobileMedia = window.matchMedia('(max-width: 767px)');

  let ticking = false;

  function update() {
    const heroRect = heroSection.getBoundingClientRect();
    const isMobile = mobileMedia.matches;

    let shouldReduce;

    if (isMobile) {
      // 모바일: hero의 절반 이상 스크롤되면 축소
      const heroHalfPoint = heroSection.offsetHeight / 4;
      const scrolledInHero = -heroRect.top;

      shouldReduce = scrolledInHero >= heroHalfPoint;
    } else {
      // PC / 태블릿: hero가 화면 위로 완전히 벗어나면 축소
      shouldReduce = heroRect.bottom <= 0;
    }

    cta.classList.toggle('is-reduced', shouldReduce);

    /**
     * hero가 화면 안에 있을 때:
     * CTA를 hero 하단 근처에 맞춤
     */
    if (!shouldReduce && heroRect.bottom > 0) {
      const viewportHeight = window.innerHeight;
      const distanceFromViewportBottom = viewportHeight - heroRect.bottom;
      const ctaHeight = cta.offsetHeight;

      const overlapRatio = isMobile ? 0.8 : 0.5;
      const minBottom = isMobile ? 10 : 5;

      cta.style.bottom = `${Math.max(
        distanceFromViewportBottom - ctaHeight * overlapRatio,
        minBottom
      )}px`;
    } else {
      cta.style.bottom = '8rem';
    }

    // 글자 숨김
    if (sectionHead) {
      if (isMobile) {
        // 모바일: CTA가 축소됐을 때만 텍스트 노출
        // 역스크롤해서 shouldReduce가 false가 되면 다시 숨김
        sectionHead.classList.toggle('is-visible', shouldReduce);
      } else {
        // PC/태블릿은 항상 보임
        sectionHead.classList.add('is-visible');
      }
    }

    ticking = false;
  }

  window.addEventListener(
    'scroll',
    function () {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );

  window.addEventListener('resize', update);

  // 새로고침 시 초기 상태 반영
  update();
})();
