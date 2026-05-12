/**
 * floating-cta--typeB 스크롤 제어
 *
 * PC / 태블릿:
 * hero 하단이 화면 상단에서 200px 지점에 도달하면 축소
 *
 * 모바일:
 * hero 높이의 1/8 이상 스크롤되면 축소
 *
 * 모바일: 넓은 형태일 때 section-head 숨김, 축소형 전환 후section-head 노출,
 * 역스크롤 시 즉시 숨김
 */
(function () {
  const cta = document.getElementById('floating-cta--typeB');
  const heroSection = document.querySelector('.hero');
  // const sectionHead = document.querySelector('.section-head--with-floating');

  if (!cta || !heroSection) return;

  const mobileMedia = window.matchMedia('(max-width: 767px)');

  let ticking = false;

  function update() {
    const heroRect = heroSection.getBoundingClientRect();
    const isMobile = mobileMedia.matches;

    let shouldReduce = false;

    if (isMobile) {
      // 모바일: hero 높이의 1/8 지점까지 스크롤되면 축소
      const reducePoint = heroSection.offsetHeight / 8;
      const scrolledInHero = Math.max(-heroRect.top, 0);

      shouldReduce = scrolledInHero >= reducePoint;
    } else {
      // PC / 태블릿: hero가 아직 화면에 200px 남아 있어도 축소
      // 완전히 벗어난 뒤 축소하려면 0으로 변경
      shouldReduce = heroRect.bottom <= 200;
    }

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
