"use client";

import { gsap } from "@/lib/gsap";

/* =========================================
   HERO ENTRANCE ANIMATION
========================================= */

export function createHeroAnimation(
  container: HTMLElement
) {
  const select = gsap.utils.selector(container);

  const timeline = gsap.timeline({
    defaults: {
      ease: "power3.out",
    },
  });

  // Respect reduced-motion preferences

  if (
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  ) {
    return timeline;
  }

  /* Headline reveal */

  timeline.fromTo(
    select("[data-hero-line]"),
    {
      yPercent: 110,
      opacity: 0,
    },
    {
      yPercent: 0,
      opacity: 1,
      duration: 1.2,
      stagger: 0.14,
      ease: "power4.out",
      clearProps: "transform,opacity",
    },
    0.1
  );

  /* Cake entrance */

  timeline.fromTo(
    select("[data-hero-dessert]"),
    {
      y: 80,
      scale: 0.85,
      rotation: -4,
      opacity: 0,
    },
    {
      y: 0,
      scale: 1,
      rotation: 0,
      opacity: 1,
      duration: 1.5,
      ease: "power3.out",
      clearProps: "transform,opacity",
    },
    0.4
  );

  /* Floating ingredients entrance */

  timeline.fromTo(
    select("[data-hero-ingredient]"),
    {
      y: 45,
      scale: 0.7,
      opacity: 0,
    },
    {
      y: 0,
      scale: 1,
      opacity: 1,
      duration: 1.1,
      stagger: 0.1,
      ease: "power3.out",
      clearProps: "transform,opacity",
    },
    0.7
  );

  /* Supporting content reveal */

  timeline.fromTo(
    select("[data-hero-reveal]"),
    {
      y: 25,
      opacity: 0,
    },
    {
      y: 0,
      opacity: 1,
      duration: 0.9,
      stagger: 0.12,
      clearProps: "transform,opacity",
    },
    0.8
  );

  return timeline;
}

/* =========================================
   HERO SCROLL ANIMATION
========================================= */

export function createHeroScrollAnimation(
  container: HTMLElement
) {
  const select = gsap.utils.selector(container);

  if (
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  ) {
    return gsap.timeline();
  }

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: container,

      start: "top top",

      end: "bottom top",

      scrub: 1.2,

      invalidateOnRefresh: true,
    },
  });

  /*
    Only the decorative ingredients move.

    Headline, cake and supporting content
    follow the natural document scroll.
  */

  timeline.to(
    select(".hero-ingredients"),
    {
      y: 25,
      ease: "none",
    },
    0
  );

  return timeline;
}