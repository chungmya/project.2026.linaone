/**
 * floating-cta--typeB 스크롤 제어
 * PC / 태블릿: hero 완전히 벗어남 → .is-reduced
 * 모바일: hero 1/4 이상 스크롤 → .is-reduced
 * 모바일: 넓은 형태일 때 section-head 숨김,
 *         축소형 전환 후 3초 뒤 section-head 노출,
 *         역스크롤 시 즉시 숨김
 */
(function () {
  const cta = document.getElementById('floating-cta--typeB');
  const heroSection = document.querySelector('.hero');
  const sectionHead = document.querySelector('.section-head--with-floating');

  if (!cta || !heroSection) return;

  const mobileMedia = window.matchMedia('(max-width: 767px)');

  let ticking = false;
  let sectionHeadTimer = null;

  function update() {
    const heroRect = heroSection.getBoundingClientRect();
    const isMobile = mobileMedia.matches;
    const vh = window.innerHeight;
    const ctaHeight = cta.offsetHeight;

    let shouldReduce;

    if (isMobile) {
      const reducePoint = heroSection.offsetHeight / 4;
      const scrolledInHero = Math.max(-heroRect.top, 0);

      shouldReduce = scrolledInHero >= reducePoint;
    } else {
      shouldReduce = heroRect.bottom < vh && heroRect.bottom <= ctaHeight + 80;
    }

    const wasReduced = cta.classList.contains('is-reduced');

    cta.classList.toggle('is-reduced', shouldReduce);

    // ─── CTA 위치 조정 ─────────────────────────────────
    if (!shouldReduce && heroRect.bottom > 0) {
      const viewportHeight = window.innerHeight;
      const distanceFromViewportBottom = viewportHeight - heroRect.bottom;
      const currentCtaHeight = cta.offsetHeight;
      const overlapRatio = isMobile ? 0.8 : 0.5;
      const minBottom = isMobile ? 10 : 80;

      // cta.style.bottom =
      //   Math.max(
      //     distanceFromViewportBottom - currentCtaHeight * overlapRatio,
      //     minBottom
      //   ) + 'px';
    } else {
      cta.style.bottom = isMobile ? '10px' : '80px';
    }

    // ─── section-head--with-floating 노출 제어 ─────────────────
    if (sectionHead) {
      if (isMobile) {
        const justReduced = shouldReduce && !wasReduced;
        const justExpanded = !shouldReduce && wasReduced;

        if (justReduced) {
          // 축소형으로 바뀐 순간: 3초 뒤 문구 노출
          clearTimeout(sectionHeadTimer);

          sectionHeadTimer = setTimeout(function () {
            sectionHead.classList.add('is-visible');
          });
        }

        if (justExpanded || !shouldReduce) {
          // 역스크롤하거나 넓은 형태일 때: 즉시 숨김
          clearTimeout(sectionHeadTimer);
          sectionHead.classList.remove('is-visible');
        }
      } else {
        // PC / 태블릿은 항상 노출
        clearTimeout(sectionHeadTimer);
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

  update();
})();
