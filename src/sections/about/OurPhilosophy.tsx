"use client";

import Image from "next/image";

import { useRef } from "react";

import { gsap, useGSAP } from "@/lib/gsap";

import { bakeryValues } from "@/data/about";

export default function OurPhilosophy() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            ".about-philosophy-heading-reveal",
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
                trigger: ".about-philosophy-header",
                start: "top 85%",
                once: true,
              },
            }
          );

          const cards =
            gsap.utils.toArray<HTMLElement>(
              ".about-value-card"
            );

          cards.forEach((card) => {
            const image = card.querySelector(
              ".about-value-image"
            );

            const content = card.querySelectorAll(
              ".about-value-reveal"
            );

            const timeline = gsap.timeline({
              scrollTrigger: {
                trigger: card,
                start: "top 85%",
                once: true,
              },
            });

            if (image) {
              timeline.fromTo(
                image,
                {
                  scale: 0.7,
                  opacity: 0,
                  rotation: -12,
                },
                {
                  scale: 1,
                  opacity: 1,
                  rotation: 0,

                  duration: 1.2,

                  ease: "power3.out",
                }
              );
            }

            timeline.fromTo(
              content,
              {
                y: 25,
                opacity: 0,
              },
              {
                y: 0,
                opacity: 1,

                duration: 0.8,

                stagger: 0.12,

                ease: "power3.out",
              },
              0.35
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
      className="about-philosophy-section"
    >
      <header className="about-philosophy-header">
        <p className="about-eyebrow about-philosophy-heading-reveal">
          THE LITTLE THINGS THAT MATTER
        </p>

        <h2 className="about-section-heading about-philosophy-heading-reveal">
          The things we

          <em>believe in.</em>
        </h2>

        <p className="about-philosophy-intro about-philosophy-heading-reveal">
          Three simple ideas that make our little
          world a whole lot sweeter.
        </p>
      </header>

      <div className="about-values-grid">
        {bakeryValues.map((value, index) => (
          <article
            key={value.id}
            className={`
              about-value-card
              about-value-card-${index + 1}
            `}
          >
            {/* Circular photograph */}

            <div className="about-value-visual">
              <div
                className="about-value-outline"
                aria-hidden="true"
              />

              <div className="about-value-image">
                <Image
                  src={value.image}
                  alt={value.alt}
                  width={1024}
                  height={1024}
                  unoptimized
                  draggable={false}
                />
              </div>

              <span
                className="about-value-number"
                aria-hidden="true"
              >
                {value.number}
              </span>
            </div>

            {/* Value content */}

            <div className="about-value-content">
              <h3 className="about-value-reveal">
                {value.title}
              </h3>

              <p className="about-value-description about-value-reveal">
                {value.description}
              </p>

              <p className="about-value-note about-value-reveal">
                {value.note}
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="about-philosophy-closing">
        <span aria-hidden="true" />

        <p>
          Good things. Sweet things. Lovely things.
        </p>

        <span aria-hidden="true" />
      </div>
    </section>
  );
}