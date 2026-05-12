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

    // ─── CTA 축소 기준 ─────────────────────────────────
    if (isMobile) {
      const reducePoint = heroSection.offsetHeight / 8; //hero 하단이 화면 위에서 8분 1시점 지나면 축소
      const scrolledInHero = Math.max(-heroRect.top, 0);

      shouldReduce = scrolledInHero >= reducePoint;
    } else {
      shouldReduce = heroRect.bottom <= 200; //hero가 아직 화면에 200px 남아 있어도 축소 0은 완전히 벗어나면 축소
    }

    const wasReduced = cta.classList.contains('is-reduced');

    // ─── CTA 위치 조정 ─────────────────────────────────
    // 넓은 형태일 때: CTA 하단을 hero 하단 기준으로 맞춤
    // if (!shouldReduce && heroRect.bottom > 0) {
    //   const viewportHeight = window.visualViewport
    //     ? window.visualViewport.height
    //     : window.innerHeight;

    //   /**
    //    * heroBottomOffset
    //    * 0  = CTA 하단이 hero 하단에 딱 맞음
    //    * +값 = CTA가 hero 안쪽으로 올라감
    //    * -값 = CTA가 hero 아래쪽으로 내려감
    //    */
    //   const heroBottomOffset = isMobile ? 0 : 0;

    //   const minBottom = isMobile ? 10 : 80;
    //   const maxBottom = isMobile ? 200 : 400;

    //   const desiredBottom = viewportHeight - heroRect.bottom + heroBottomOffset;

    //   const newBottom = Math.min(Math.max(desiredBottom, minBottom), maxBottom);

    //   cta.style.bottom = `${newBottom}px`;
    // } else {
    //   cta.style.bottom = isMobile ? '12px' : '80px';
    // }

    // 위치 계산 후 축소 클래스 적용
    cta.classList.toggle('is-reduced', shouldReduce);

    // ─── section-head--with-floating 노출 제어 ─────────────────

    // if (sectionHead) {
    //   if (isMobile) {
    //     sectionHead.classList.toggle('is-visible', shouldReduce);
    //   } else {
    //     sectionHead.classList.add('is-visible');
    //   }
    // }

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
