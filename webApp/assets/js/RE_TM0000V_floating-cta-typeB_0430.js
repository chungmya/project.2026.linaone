gsap.registerPlugin(Flip);

const floatingCta = document.querySelector('.floating-cta--typeB');
const pill = document.querySelector('.cta-pill');
const full = document.querySelector('.cta-pill__inner--full');
const small = document.querySelector('.cta-pill__inner--small');

function setFloatingReduced(isReduced) {
  const state = Flip.getState(pill, full);

  floatingCta.classList.toggle('is-reduced', isReduced);

  Flip.from(state, {
    duration: 0.65,
    ease: 'expo.out',
    absolute: true,
    nested: false,
    prune: true,
  });

  gsap.killTweensOf([full, small]);

  if (isReduced) {
    gsap
      .timeline()
      .to(
        full,
        {
          autoAlpha: 0,
          duration: 0.3,
          ease: 'none',
        },
        0
      )
      .fromTo(
        small,
        {
          autoAlpha: 0,
        },
        {
          autoAlpha: 1,
          duration: 0.5,
          ease: 'power1.out',
        },
        0.24
      );
  } else {
    gsap
      .timeline()
      .to(
        small,
        {
          autoAlpha: 0,
          duration: 0.1,
          ease: 'none',
        },
        0
      )
      .fromTo(
        full,
        {
          autoAlpha: 0,
        },
        {
          autoAlpha: 1,
          duration: 0.24,
          ease: 'power1.out',
        },
        0.14
      );
  }
}
const hero = document.querySelector('.hero');
let isReduced = false;

const observer = new IntersectionObserver(
  ([entry]) => {
    const nextReduced = !entry.isIntersecting;

    if (nextReduced === isReduced) return;

    isReduced = nextReduced;
    setFloatingReduced(isReduced);
  },
  {
    threshold: 0,
  }
);

observer.observe(hero);
