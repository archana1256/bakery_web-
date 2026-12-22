"use client";

import Image from "next/image";

import { useRef } from "react";

import { ArrowDown } from "lucide-react";

import { gsap, useGSAP } from "@/lib/gsap";

import { images } from "@/data/images";

const decorations = [
  {
    image: images.ingredients.strawberry,
    className: "chefs-berry-one",
  },
  {
    image: images.ingredients.blueberry,
    className: "chefs-berry-two",
  },
  {
    image: images.ingredients.raspberry,
    className: "chefs-berry-three",
  },
  {
    image: images.ingredients.mint,
    className: "chefs-berry-four",
  },
  {
    image: images.ingredients.blackberry,
    className: "chefs-berry-five",
  },
];

export default function ChefsHero() {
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
            ".chefs-hero-reveal",
            {
              y: 45,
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
            ".chefs-hero-ingredient",
            {
              scale: 0.6,
              opacity: 0,
            },
            {
              scale: 1,
              opacity: 1,
              duration: 1.2,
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
      className="chefs-page-hero"
    >
      {/* Floating ingredients */}

      <div
        className="chefs-hero-decorations"
        aria-hidden="true"
      >
        {decorations.map((item) => (
          <div
            key={item.className}
            className={`
              chefs-hero-ingredient
              ${item.className}
            `}
          >
            <Image
              src={item.image}
              alt=""
              width={300}
              height={300}
              unoptimized
              draggable={false}
            />
          </div>
        ))}
      </div>

      {/* Hero content */}

      <div className="chefs-page-hero-content">
        <p className="chefs-page-eyebrow chefs-hero-reveal">
          THE PEOPLE BEHIND THE SWEETNESS
        </p>

        <h1 className="chefs-page-title">
          <span className="chefs-hero-reveal">
            A little flour.
          </span>

          <em className="chefs-hero-reveal">
            A lot of love.
          </em>
        </h1>

        <p className="chefs-page-intro chefs-hero-reveal">
          Meet the hands, hearts and creativity
          behind every delicious bite. Because
          beautiful baking begins with people
          who love what they do.
        </p>

        <p className="chefs-page-handwritten chefs-hero-reveal">
          Made from the heart, always.
        </p>

        <a
          href="#our-chefs-team"
          className="chefs-page-scroll chefs-hero-reveal"
          aria-label="Explore our chef profiles"
        >
          <ArrowDown size={25} />
        </a>
      </div>
    </section>
  );
}