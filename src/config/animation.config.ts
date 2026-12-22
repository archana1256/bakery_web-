export const animationConfig = {
  duration: {
    instant: 0.15,
    fast: 0.35,
    normal: 0.65,
    slow: 1,
    cinematic: 1.5,
  },

  ease: {
    default: "power3.out",
    smooth: "power2.inOut",
    reveal: "power4.out",
    elastic: "elastic.out(1, 0.6)",
    bounce: "back.out(1.4)",
    linear: "none",
  },

  stagger: {
    characters: 0.025,
    words: 0.07,
    lines: 0.12,
    cards: 0.1,
    images: 0.15,
  },

  breakpoints: {
    mobile: 767,
    tablet: 1023,
    desktop: 1024,
  },

  hero: {
    introDuration: 1.4,
    textDuration: 1.1,
    dessertDuration: 1.6,
    ingredientDuration: 2.4,

    parallaxStrength: 35,

    floatingDistance: 18,

    scrollDistance: 1.4,
  },

  dessertUniverse: {
    scrub: 1,
    scrollMultiplier: 1,
    snap: false,
  },

  cakeAssembly: {
    scrollDistance: 2.8,
    scrub: 0.8,
    layerSpacing: 110,
  },

  chef: {
    imageRevealDuration: 1.2,
    textRevealDuration: 0.9,
    parallaxStrength: 45,
  },

  customers: {
    marqueeDuration: 35,
    imageParallax: 30,
  },

  smoothScroll: {
    duration: 1.1,
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1,
  },
} as const;