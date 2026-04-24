/**
 * floating-cta--typeB 스크롤 제어
 *
 * 동작 흐름:
 *  1. hero 완전히 벗어남 → .is-reduced (pill width 축소 + --small 콘텐츠로 전환)
 *  2. hero로 다시 올라옴 → .is-reduced 제거 (원래 상태 복원) */

(function () {
  const cta = document.getElementById('floating-cta--typeB');
  const heroSection = document.querySelector('.hero'); // ← 실제 hero 선택자로 변경

  if (!cta || !heroSection) return;

  let ticking = false;

  function update() {
    const heroRect = heroSection.getBoundingClientRect();
    const heroHeight = heroSection.offsetHeight;
    const scrolledInHero = -heroRect.top;

    // hero 완전히 벗어나면 축소 전환
    if (heroRect.bottom <= 0) {
      cta.classList.add('is-reduced');
    } else {
      cta.classList.remove('is-reduced');
    }

    ticking = false;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );

  // 새로고침 시 초기 상태 반영
  update();
})();
