"use client";

import {
  useEffect,
  type ReactNode,
} from "react";

import Lenis from "lenis";

import {
  gsap,
  ScrollTrigger,
} from "@/lib/gsap";

import {
  animationConfig,
} from "@/config/animation.config";

import {
  siteConfig,
} from "@/config/site.config";

interface SmoothScrollProviderProps {
  children: ReactNode;
}

export default function SmoothScrollProvider({
  children,
}: SmoothScrollProviderProps) {
  useEffect(() => {
    if (!siteConfig.features.smoothScrolling) {
      return;
    }

    const mediaQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let cleanup: (() => void) | undefined;

    function initialize() {
      cleanup?.();
      cleanup = undefined;

      if (mediaQuery.matches) {
        ScrollTrigger.refresh();
        return;
      }

      const lenis = new Lenis({
        duration:
          animationConfig.smoothScroll.duration,

        smoothWheel:
          animationConfig.smoothScroll.smoothWheel,

        wheelMultiplier:
          animationConfig.smoothScroll.wheelMultiplier,

        touchMultiplier:
          animationConfig.smoothScroll.touchMultiplier,

        syncTouch: false,

        autoRaf: false,

        anchors: true,
      });

      const updateScrollTrigger = () => {
        ScrollTrigger.update();
      };

      lenis.on(
        "scroll",
        updateScrollTrigger
      );

      const ticker = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(ticker);

      gsap.ticker.lagSmoothing(0);

      const refresh = () => {
        lenis.resize();
        ScrollTrigger.refresh();
      };

      window.addEventListener(
        "load",
        refresh
      );

      const frame = requestAnimationFrame(
        refresh
      );

      cleanup = () => {
        cancelAnimationFrame(frame);

        window.removeEventListener(
          "load",
          refresh
        );

        lenis.off(
          "scroll",
          updateScrollTrigger
        );

        gsap.ticker.remove(ticker);

        lenis.destroy();

        gsap.ticker.lagSmoothing(500, 33);
      };
    }

    initialize();

    mediaQuery.addEventListener(
      "change",
      initialize
    );

    return () => {
      cleanup?.();

      mediaQuery.removeEventListener(
        "change",
        initialize
      );
    };
  }, []);

  return <>{children}</>;
}