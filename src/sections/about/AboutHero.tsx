"use client";

import Image from "next/image";

import { useRef } from "react";

import { ArrowDown } from "lucide-react";

import { gsap, useGSAP } from "@/lib/gsap";

import { images } from "@/data/images";

import { brandStory } from "@/data/about";

const decorations = [
  {
    image: images.ingredients.strawberry,
    className: "about-berry-one",
  },
  {
    image: images.ingredients.blueberry,
    className: "about-berry-two",
  },
  {
    image: images.ingredients.raspberry,
    className: "about-berry-three",
  },
  {
    image: images.ingredients.mint,
    className: "about-berry-four",
  },
  {
    image: images.ingredients.blackberry,
    className: "about-berry-five",
  },
];

export default function AboutHero() {
  const sectionRef = useRef<HTMLElement>(null);

  const hero = brandStory.hero;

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
            ".about-hero-reveal",
            {
              y: 45,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 1.15,
              stagger: 0.14,
            }
          );

          timeline.fromTo(
            ".about-hero-ingredient",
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

          gsap.fromTo(
            ".about-hero-image-mask",
            {
              clipPath:
                "inset(15% 12% 15% 12% round 35px)",
            },
            {
              clipPath:
                "inset(0% 0% 0% 0% round 20px)",

              ease: "none",

              scrollTrigger: {
                trigger: ".about-hero-visual",
                start: "top 95%",
                end: "top 25%",
                scrub: 1.2,
              },
            }
          );

          gsap.fromTo(
            ".about-hero-image",
            {
              scale: 1.12,
            },
            {
              scale: 1,

              ease: "none",

              scrollTrigger: {
                trigger: ".about-hero-visual",
                start: "top bottom",
                end: "bottom top",
                scrub: 1.5,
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
      className="about-page-hero"
    >
      {/* Hero introduction */}

      <div className="about-hero-intro">
        {/* Floating ingredients */}

        <div
          className="about-hero-decorations"
          aria-hidden="true"
        >
          {decorations.map((item) => (
            <div
              key={item.className}
              className={`
                about-hero-ingredient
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

        {/* Main content */}

        <div className="about-hero-content">
          <p className="about-eyebrow about-hero-reveal">
            {hero.eyebrow}
          </p>

          <h1 className="about-hero-title">
            <span className="about-hero-reveal">
              {hero.title.first}
            </span>

            <em className="about-hero-reveal">
              {hero.title.second}
            </em>
          </h1>

          <p className="about-hero-description about-hero-reveal">
            {hero.description}
          </p>

          <p className="about-hero-handwritten about-hero-reveal">
            {hero.handwritten}
          </p>

          <a
            href="#our-beginning"
            className="about-scroll-button about-hero-reveal"
            aria-label="Discover our story"
          >
            <ArrowDown size={24} />
          </a>
        </div>
      </div>

      {/* Large bakery photograph */}

      <figure className="about-hero-visual">
        <div className="about-hero-image-mask">
          <Image
            src={hero.image}
            alt={hero.imageAlt}
            width={1920}
            height={1080}
            className="about-hero-image"
            unoptimized
            draggable={false}
          />
        </div>

        <figcaption className="about-hero-caption">
          <span>
            Welcome to our little world.
          </span>

          <span>
            CRUMBS & BERRIES
          </span>
        </figcaption>
      </figure>
    </section>
  );
}