"use client";

import Image from "next/image";
import Link from "next/link";

import { useRef, useState } from "react";

import {
  ArrowDown,
  ArrowUpRight,
} from "lucide-react";

import { useGSAP, gsap } from "@/lib/gsap";

import {
  createHeroAnimation,
  createHeroScrollAnimation,
} from "@/animations/hero.animation";

import { images } from "@/data/images";

import HeroTypography from "./HeroTypography";
import HeroIngredients from "./HeroIngredients";

export default function Hero() {
  const container = useRef<HTMLElement>(null);

  const [cakeFailed, setCakeFailed] =
    useState(false);

  const [fallbackFailed, setFallbackFailed] =
    useState(false);

  useGSAP(
    () => {
      if (!container.current) return;

      const element = container.current;

      const media = gsap.matchMedia();

      /* Entrance animations */

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          createHeroAnimation(element);
        }
      );

      /* Scroll animations */

      media.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          createHeroScrollAnimation(element);
        }
      );

      return () => {
        media.revert();
      };
    },
    {
      scope: container,
    }
  );

  return (
    <section
      ref={container}
      className="bakery-hero"
    >
      {/* Floating strawberries, berries and mint */}

      <HeroIngredients />

      {/* Main hero typography */}

      <div
        data-hero-text-parallax
        className="hero-text-layer"
      >
        <HeroTypography />
      </div>

      {/* Main strawberry cake */}

      <div
        data-hero-dessert-parallax
        className="hero-dessert-parallax"
      >
        <div
          data-hero-dessert
          className="hero-dessert"
        >
          {!fallbackFailed && (
            <Image
              src={
                cakeFailed
                  ? images.hero.fallback
                  : images.hero.cake
              }
              alt="Signature handcrafted bakery cake"
              width={1400}
              height={1400}
              priority
              unoptimized
              draggable={false}
              sizes="(max-width: 768px) 85vw, 48vw"
              onError={() => {
                if (cakeFailed) {
                  setFallbackFailed(true);
                } else {
                  setCakeFailed(true);
                }
              }}
              className={
                cakeFailed
                  ? "hero-cake-fallback"
                  : "hero-cake-image"
              }
            />
          )}

          {fallbackFailed && (
            <div className="hero-image-placeholder">
              <span className="handwritten">
                Something sweet is coming.
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Left editorial content */}

      <div
        data-hero-reveal
        className="hero-bottom-left"
      >
        <p className="hero-handwritten">
          Made with love,
          <br />
          served with joy.
        </p>

        <p className="hero-description">
          Handcrafted cakes, delicious donuts
          and little moments of happiness.
        </p>
      </div>

      {/* Right call to action */}

      <div
        data-hero-reveal
        className="hero-bottom-right"
      >
        <Link
          href="/menu"
          className="hero-cta"
        >
          Explore our desserts

          <ArrowUpRight size={21} />
        </Link>

        <p>
          Freshly baked. Always delightful.
        </p>
      </div>

      {/* Scroll indicator */}

      <Link
        href="#sweet-parade"
        className="hero-scroll-indicator"
        aria-label="Scroll to dessert collection"
      >
        <ArrowDown size={22} />
      </Link>
    </section>
  );
}