"use client";

import Image from "next/image";

import { useRef } from "react";

import { ArrowDownRight } from "lucide-react";

import { gsap, useGSAP } from "@/lib/gsap";

import { images } from "@/data/images";

import { customCakeHero } from "@/data/custom-cakes";

export default function CustomCakesHero() {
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
            ".cc-hero-reveal",
            {
              y: 45,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 1.1,
              stagger: 0.13,
            }
          );

          timeline.fromTo(
            ".cc-hero-berry",
            {
              opacity: 0,
              scale: 0.6,
            },
            {
              opacity: 1,
              scale: 1,
              duration: 1,
              stagger: 0.15,
            },
            0.3
          );

          gsap.fromTo(
            ".cc-hero-image",
            {
              scale: 1.12,
            },
            {
              scale: 1,
              ease: "none",

              scrollTrigger: {
                trigger: ".cc-hero-visual",
                start: "top bottom",
                end: "bottom top",
                scrub: 1.2,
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
      className="cc-hero"
    >
      <div
        className="cc-hero-berry cc-hero-berry-one"
        aria-hidden="true"
      >
        <Image
          src={images.ingredients.strawberry}
          alt=""
          width={300}
          height={300}
          unoptimized
        />
      </div>

      <div
        className="cc-hero-berry cc-hero-berry-two"
        aria-hidden="true"
      >
        <Image
          src={images.ingredients.blueberry}
          alt=""
          width={150}
          height={150}
          unoptimized
        />
      </div>

      <div
        className="cc-hero-berry cc-hero-berry-three"
        aria-hidden="true"
      >
        <Image
          src={images.ingredients.raspberry}
          alt=""
          width={200}
          height={200}
          unoptimized
        />
      </div>

      <div
        className="cc-hero-berry cc-hero-berry-four"
        aria-hidden="true"
      >
        <Image
          src={images.ingredients.mint}
          alt=""
          width={200}
          height={200}
          unoptimized
        />
      </div>

      <header className="cc-hero-content">
        <p className="cc-eyebrow cc-hero-reveal">
          {customCakeHero.eyebrow}
        </p>

        <h1 className="cc-hero-heading">
          <span className="cc-hero-reveal">
            {customCakeHero.title.first}
          </span>

          <em className="cc-hero-reveal">
            {customCakeHero.title.second}
          </em>
        </h1>

        <p className="cc-hero-description cc-hero-reveal">
          {customCakeHero.description}
        </p>

        <a
          href="#cake-builder"
          className="cc-button cc-hero-reveal"
        >
          Design your cake

          <ArrowDownRight size={22} />
        </a>
      </header>

      <figure className="cc-hero-visual">
        <div className="cc-hero-image-mask">
          <Image
            src={customCakeHero.image}
            alt="An arrangement of beautifully decorated celebration cakes"
            width={1920}
            height={1080}
            className="cc-hero-image"
            unoptimized
            draggable={false}
          />
        </div>

        <figcaption>
          {customCakeHero.note}
        </figcaption>
      </figure>
    </section>
  );
}