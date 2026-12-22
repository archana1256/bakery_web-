"use client";

import Image from "next/image";

import { useRef } from "react";

import { ArrowDown } from "lucide-react";

import { images } from "@/data/images";

import { gsap, useGSAP } from "@/lib/gsap";

const decorations = [
  {
    image: images.ingredients.strawberry,
    className: "moments-berry-one",
  },
  {
    image: images.ingredients.blueberry,
    className: "moments-berry-two",
  },
  {
    image: images.ingredients.raspberry,
    className: "moments-berry-three",
  },
  {
    image: images.ingredients.mint,
    className: "moments-berry-four",
  },
];

export default function CustomersHero() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const timeline = gsap.timeline({
            defaults: {
              ease: "power3.out",
            },
          });

          timeline.fromTo(
            ".moments-hero-reveal",
            {
              y: 40,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,

              duration: 1.1,
              stagger: 0.14,
            }
          );

          timeline.fromTo(
            ".moments-hero-berry",
            {
              scale: 0.6,
              opacity: 0,
            },
            {
              scale: 1,
              opacity: 1,

              duration: 1.1,
              stagger: 0.12,
            },
            0.3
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
      className="moments-hero"
    >
      {/* Floating ingredients */}

      <div
        className="moments-hero-decorations"
        aria-hidden="true"
      >
        {decorations.map((decoration) => (
          <div
            key={decoration.className}
            className={`
              moments-hero-berry
              ${decoration.className}
            `}
          >
            <Image
              src={decoration.image}
              alt=""
              width={300}
              height={300}
              unoptimized
              draggable={false}
            />
          </div>
        ))}
      </div>

      {/* Main heading */}

      <div className="moments-hero-content">
        <p className="moments-hero-eyebrow moments-hero-reveal">
          GOOD FOOD. GOOD MOOD. GOOD MEMORIES.
        </p>

        <h1 className="moments-hero-title">
          <span className="moments-hero-reveal">
            Life&apos;s little
          </span>

          <em className="moments-hero-reveal">
            sweet moments.
          </em>
        </h1>

        <p className="moments-hero-description moments-hero-reveal">
          The sweetest part of baking is the
          happiness it brings. From quiet
          coffee dates to celebrations with
          your favourite people, there is
          always a reason for something sweet.
        </p>

        <p className="moments-hero-handwritten moments-hero-reveal">
          Made for the moments that matter.
        </p>

        <a
          href="#sweet-moments-gallery"
          className="moments-hero-scroll moments-hero-reveal"
          aria-label="Explore sweet moments"
        >
          <ArrowDown size={24} />
        </a>
      </div>
    </section>
  );
}