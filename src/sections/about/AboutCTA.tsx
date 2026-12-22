"use client";

import Image from "next/image";
import Link from "next/link";

import { useRef } from "react";

import { ArrowUpRight } from "lucide-react";

import { gsap, useGSAP } from "@/lib/gsap";

import { images } from "@/data/images";

export default function AboutCTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            ".about-cta-reveal",
            {
              y: 40,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,

              duration: 1.1,

              stagger: 0.15,

              ease: "power3.out",

              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 80%",
                once: true,
              },
            }
          );
        }
      );

      return () => media.revert();
    },
    {
      scope: sectionRef,
    }
  );

  return (
    <section
      ref={sectionRef}
      className="about-page-cta"
    >
      {/* Decorative rings */}

      <div
        className="about-cta-ring about-cta-ring-one"
        aria-hidden="true"
      />

      <div
        className="about-cta-ring about-cta-ring-two"
        aria-hidden="true"
      />

      {/* Floating ingredients */}

      <div
        className="about-cta-strawberry"
        aria-hidden="true"
      >
        <Image
          src={images.ingredients.strawberryHalf}
          alt=""
          width={300}
          height={300}
          unoptimized
          draggable={false}
        />
      </div>

      <div
        className="about-cta-blueberry"
        aria-hidden="true"
      >
        <Image
          src={images.ingredients.blueberry}
          alt=""
          width={150}
          height={150}
          unoptimized
          draggable={false}
        />
      </div>

      <div
        className="about-cta-mint"
        aria-hidden="true"
      >
        <Image
          src={images.ingredients.mint}
          alt=""
          width={200}
          height={200}
          unoptimized
          draggable={false}
        />
      </div>

      {/* Main content */}

      <div className="about-cta-content">
        <p className="about-eyebrow about-cta-reveal">
          A LITTLE HAPPINESS NEVER HURT
        </p>

        <h2 className="about-cta-heading">
          <span className="about-cta-reveal">
            Here's to the
          </span>

          <em className="about-cta-reveal">
            sweet things in life.
          </em>
        </h2>

        <p className="about-cta-description about-cta-reveal">
          Whatever the occasion, whatever the mood,
          there's always room for a little something
          sweet.
        </p>

        <div className="about-cta-actions about-cta-reveal">
          <Link
            href="/menu"
            className="about-cta-primary"
          >
            Explore our desserts

            <ArrowUpRight size={22} />
          </Link>

          <Link
            href="/custom-cakes"
            className="about-cta-secondary"
          >
            Make it special

            <ArrowUpRight size={22} />
          </Link>
        </div>

        <p className="about-cta-note about-cta-reveal">
          With love, Crumbs & Berries.
        </p>
      </div>
    </section>
  );
}