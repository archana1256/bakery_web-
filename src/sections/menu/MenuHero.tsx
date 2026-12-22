"use client";

import Image from "next/image";

import { useRef } from "react";

import { ArrowDown } from "lucide-react";

import { gsap, useGSAP } from "@/lib/gsap";

const decorations = [
  {
    image: "/images/ingredients/strawberry.webp",
    className: "menu-hero-strawberry",
  },
  {
    image: "/images/ingredients/blueberry.webp",
    className: "menu-hero-blueberry",
  },
  {
    image: "/images/ingredients/raspberry.webp",
    className: "menu-hero-raspberry",
  },
  {
    image: "/images/ingredients/mint.webp",
    className: "menu-hero-mint",
  },
  {
    image: "/images/ingredients/blackberry.webp",
    className: "menu-hero-blackberry",
  },
];

export default function MenuHero() {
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
            ".menu-hero-reveal",
            {
              y: 40,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              stagger: 0.13,
            }
          );

          timeline.fromTo(
            ".menu-hero-decoration",
            {
              scale: 0.6,
              opacity: 0,
            },
            {
              scale: 1,
              opacity: 1,
              duration: 1.1,
              stagger: 0.1,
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
      className="menu-hero-section"
    >
      <div
        className="menu-hero-background"
        aria-hidden="true"
      />

      <div
        className="menu-hero-decorations"
        aria-hidden="true"
      >
        {decorations.map((decoration) => (
          <div
            key={decoration.image}
            className={`
              menu-hero-decoration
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

      <div className="menu-hero-content">
        <p className="menu-hero-eyebrow menu-hero-reveal">
          FRESH FROM OUR BAKERY
        </p>

        <h1 className="menu-hero-title">
          <span className="menu-hero-reveal">
            A little something
          </span>

          <em className="menu-hero-reveal">
            for every craving.
          </em>
        </h1>

        <p className="menu-hero-description menu-hero-reveal">
          From buttery mornings to berry sweet
          evenings, discover a little happiness
          in every bite.
        </p>

        <p className="menu-hero-handwritten menu-hero-reveal">
          Go on, treat yourself!
        </p>

        <a
          href="#menu-collection"
          className="menu-hero-scroll menu-hero-reveal"
          aria-label="Explore the menu"
        >
          <ArrowDown size={24} />
        </a>
      </div>
    </section>
  );
}