document.addEventListener('DOMContentLoaded', (event) => {
  console.log('그래프 JS 실행됨');

  gsap.registerPlugin(ScrollTrigger);

  // 그래프
  const bars = document.querySelectorAll('.income-chart__bar');

  bars.forEach((bar, i) => {
    getComputedStyle(el).getPropertyValue('--bar-height').trim(); // "46%", "57%", "100%"

    gsap.fromTo(
      bar,
      { height: '0%' },
      {
        height: targetHeight,
        duration: 0.9,
        ease: 'power2.out',
        delay: i * 0.15, // 막대마다 0.15초 시간차
        scrollTrigger: {
          trigger: '.income-chart',
          start: 'top 75%', // 뷰포트 75% 지점에서 시작
          once: true, // 한 번만 실행
        },
      }
    );
  });
});
