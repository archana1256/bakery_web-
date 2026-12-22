"use client";

import Image from "next/image";

import { useRef } from "react";

import { gsap, useGSAP } from "@/lib/gsap";

import { images } from "@/data/images";

import { craftsmanship } from "@/data/chefs";

export default function ChefsCraft() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            ".chefs-kitchen-mask",
            {
              clipPath:
                "inset(100% 0% 0% 0%)",
            },
            {
              clipPath:
                "inset(0% 0% 0% 0%)",

              duration: 1.5,

              ease: "power4.inOut",

              scrollTrigger: {
                trigger: ".chefs-kitchen-visual",
                start: "top 85%",
                once: true,
              },
            }
          );

          gsap.fromTo(
            ".chefs-kitchen-reveal",
            {
              y: 40,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,

              duration: 1,
              stagger: 0.15,

              ease: "power3.out",

              scrollTrigger: {
                trigger: ".chefs-kitchen-content",
                start: "top 85%",
                once: true,
              },
            }
          );

          const elements =
            gsap.utils.toArray<HTMLElement>(
              ".chefs-craft-reveal"
            );

          elements.forEach((element) => {
            gsap.fromTo(
              element,
              {
                y: 55,
                opacity: 0,
              },
              {
                y: 0,
                opacity: 1,
                duration: 1.2,
                ease: "power3.out",

                scrollTrigger: {
                  trigger: element,
                  start: "top 85%",
                  once: true,
                },
              }
            );
          });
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
      className="chefs-craft-section"
    >
      {/* Kitchen editorial layout */}

      <div className="chefs-kitchen-layout">
        <div className="chefs-kitchen-visual">
          <div
            className="chefs-kitchen-outline"
            aria-hidden="true"
          />

          <div className="chefs-kitchen-mask">
            <div className="chefs-kitchen-image">
              <Image
                src={images.chefs.kitchen}
                alt="Baker preparing croissants in an artisan bakery"
                width={1024}
                height={1536}
                unoptimized
                draggable={false}
              />
            </div>
          </div>
        </div>

        <div className="chefs-kitchen-content">
          <p className="chefs-page-eyebrow chefs-kitchen-reveal">
            INSIDE OUR LITTLE WORLD
          </p>

          <h2 className="chefs-section-heading chefs-kitchen-reveal">
            Behind the
            <br />
            <em>sweetness.</em>
          </h2>

          <p className="chefs-kitchen-description chefs-kitchen-reveal">
            A little flour on the counter,
            the fragrance of freshly baked
            pastries and the quiet joy of
            creating something beautiful
            from simple ingredients.
          </p>

          <p className="chefs-kitchen-description chefs-kitchen-reveal">
            From the first fold of pastry
            dough to the final decoration
            on a celebration cake, every
            step is an opportunity to make
            something special.
          </p>

          <div className="chefs-kitchen-divider chefs-kitchen-reveal" />

          <p className="chefs-kitchen-note chefs-kitchen-reveal">
            Where the magic happens.
          </p>
        </div>
      </div>

      {/* Craftsmanship heading */}

      <header className="chefs-craft-header chefs-craft-reveal">
        <p className="chefs-page-eyebrow">
          THE ART OF MAKING GOOD THINGS
        </p>

        <h2 className="chefs-section-heading">
          Little details.
          <br />
          <em>Lovely things.</em>
        </h2>
      </header>

      {/* Baking and cake decoration */}

      <div className="chefs-craft-grid">
        {craftsmanship.map((craft, index) => (
          <article
            key={craft.id}
            className={`
              chefs-craft-card
              chefs-craft-card-${index + 1}
              chefs-craft-reveal
            `}
          >
            <div className="chefs-craft-image">
              <div
                className="chefs-craft-tape"
                aria-hidden="true"
              />

              <Image
                src={craft.image}
                alt={craft.alt}
                width={1024}
                height={1024}
                unoptimized
                draggable={false}
              />
            </div>

            <h3>{craft.title}</h3>

            <p className="chefs-craft-description">
              {craft.description}
            </p>

            <p className="chefs-craft-note">
              {craft.note}
            </p>
          </article>
        ))}
      </div>

      {/* Closing statement */}

      <div className="chefs-craft-closing chefs-craft-reveal">
        <span />

        <p>
          The secret ingredient is always love.
        </p>

        <span />
      </div>
    </section>
  );
}