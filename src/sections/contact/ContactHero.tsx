"use client";

import Image from "next/image";

import { useRef } from "react";

import { ArrowDownRight } from "lucide-react";

import { gsap, useGSAP } from "@/lib/gsap";

import { images } from "@/data/images";

import { contactHero } from "@/data/contact";

const decorations = [
  {
    image: images.ingredients.strawberry,
    className: "bc-berry-one",
  },
  {
    image: images.ingredients.blueberry,
    className: "bc-berry-two",
  },
  {
    image: images.ingredients.raspberry,
    className: "bc-berry-three",
  },
  {
    image: images.ingredients.mint,
    className: "bc-berry-four",
  },
];

export default function ContactHero() {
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
            ".bc-hero-reveal",
            {
              y: 40,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              stagger: 0.12,
            }
          );

          timeline.fromTo(
            ".bc-hero-decoration",
            {
              scale: 0.6,
              opacity: 0,
            },
            {
              scale: 1,
              opacity: 1,
              duration: 1,
              stagger: 0.1,
            },
            0.25
          );

          gsap.fromTo(
            ".bc-hero-image-mask",
            {
              clipPath: "inset(100% 0% 0% 0%)",
            },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.5,
              ease: "power4.inOut",

              scrollTrigger: {
                trigger: ".bc-hero-visual",
                start: "top 90%",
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
      className="bc-hero"
    >
      {decorations.map((item) => (
        <div
          key={item.className}
          className={`bc-hero-decoration ${item.className}`}
          aria-hidden="true"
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

      <header className="bc-hero-content">
        <p className="bc-eyebrow bc-hero-reveal">
          {contactHero.eyebrow}
        </p>

        <h1 className="bc-hero-heading">
          <span className="bc-hero-reveal">
            {contactHero.heading.first}
          </span>

          <em className="bc-hero-reveal">
            {contactHero.heading.second}
          </em>
        </h1>

        <p className="bc-hero-description bc-hero-reveal">
          {contactHero.description}
        </p>

        <a
          href="#contact-enquiry"
          className="bc-button bc-hero-reveal"
        >
          Send a little hello

          <ArrowDownRight size={22} />
        </a>
      </header>

      <figure className="bc-hero-visual">
        <div className="bc-hero-image-mask">
          <Image
            src={contactHero.image}
            alt="Welcoming Crumbs and Berries bakery storefront"
            width={1920}
            height={1080}
            className="bc-hero-image"
            unoptimized
          />
        </div>

        <figcaption className="bc-handwritten">
          {contactHero.note}
        </figcaption>
      </figure>
    </section>
  );
}