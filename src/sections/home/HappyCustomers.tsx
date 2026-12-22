"use client";

import Image from "next/image";
import Link from "next/link";

import { useRef } from "react";

import type { CSSProperties } from "react";

import { ArrowUpRight } from "lucide-react";

import { gsap, useGSAP } from "@/lib/gsap";

import {
  featuredCustomerMoments,
} from "@/data/customers";

export default function HappyCustomers() {
  const sectionRef =
    useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          /* =================================
             HEADING REVEAL
          ================================= */

          gsap.fromTo(
            ".customer-heading-reveal",
            {
              y: 45,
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

          /* =================================
             POLAROID ENTRANCE
          ================================= */

          const photographs =
            gsap.utils.toArray<HTMLElement>(
              ".customer-photo-motion"
            );

          photographs.forEach(
            (photograph, index) => {
              const directions = [-90, 0, 90];

              gsap.fromTo(
                photograph,
                {
                  x: directions[index] ?? 0,
                  y: 90,
                  opacity: 0,
                  scale: 0.86,

                  rotation:
                    index === 1 ? 12 : -12,
                },
                {
                  x: 0,
                  y: 0,
                  opacity: 1,
                  scale: 1,
                  rotation: 0,

                  duration: 1.35,

                  delay: index * 0.13,

                  ease: "power3.out",

                  scrollTrigger: {
                    trigger:
                      ".customer-scrapbook-stage",

                    start: "top 82%",

                    once: true,
                  },

                  clearProps: "transform",
                }
              );
            }
          );

          /* =================================
             SCROLL PARALLAX
          ================================= */

          const parallaxElements =
            gsap.utils.toArray<HTMLElement>(
              ".customer-photo-parallax"
            );

          parallaxElements.forEach(
            (element, index) => {
              const distances = [30, -45, 25];

              gsap.fromTo(
                element,
                {
                  y: 0,
                },
                {
                  y: distances[index] ?? 0,

                  ease: "none",

                  scrollTrigger: {
                    trigger:
                      ".customer-scrapbook-stage",

                    start: "top bottom",

                    end: "bottom top",

                    scrub: 1.5,
                  },
                }
              );
            }
          );

          /* =================================
             HANDWRITTEN NOTES
          ================================= */

          gsap.fromTo(
            ".customer-scrapbook-doodle",
            {
              opacity: 0,
              scale: 0.7,
            },
            {
              opacity: 1,
              scale: 1,

              duration: 0.9,
              stagger: 0.15,

              ease: "back.out(1.4)",

              scrollTrigger: {
                trigger:
                  ".customer-scrapbook-stage",

                start: "top 65%",

                once: true,
              },
            }
          );

          /* =================================
             BOTTOM CONTENT
          ================================= */

          gsap.fromTo(
            ".customer-footer-reveal",
            {
              y: 30,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,

              duration: 0.9,
              stagger: 0.12,

              ease: "power3.out",

              scrollTrigger: {
                trigger:
                  ".customer-scrapbook-footer",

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
      id="happy-customers"
      className="customer-scrapbook-section"
    >
      {/* Background decoration */}

      <div
        className="customer-scrapbook-background"
        aria-hidden="true"
      />

      {/* Section heading */}

      <header className="customer-scrapbook-header">
        <p className="customer-scrapbook-eyebrow customer-heading-reveal">
          THE SWEETER SIDE OF LIFE
        </p>

        <h2 className="customer-scrapbook-heading">
          <span className="customer-heading-reveal">
            Happiness looks
          </span>

          <em className="customer-heading-reveal">
            good on you.
          </em>
        </h2>

        <p className="customer-scrapbook-intro customer-heading-reveal">
          Because the best memories are made
          over something sweet.
        </p>
      </header>

      {/* =================================
          SCRAPBOOK STAGE
      ================================= */}

      <div className="customer-scrapbook-stage">

        {/* Handwritten decorative notes */}

        <span
          className="
            customer-scrapbook-doodle
            customer-doodle-left
          "
          aria-hidden="true"
        >
          A little more joy!
        </span>

        <span
          className="
            customer-scrapbook-doodle
            customer-doodle-right
          "
          aria-hidden="true"
        >
          Sweet moments.
        </span>

        {/* Hand-drawn arrow */}

        <svg
          className="
            customer-scrapbook-doodle
            customer-doodle-arrow
          "
          viewBox="0 0 180 100"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="
              M10 15
              C40 5 95 5 100 38
              C105 70 60 70 68 42
              C75 15 135 30 164 80
            "
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="6 6"
          />

          <path
            d="M146 75 L164 80 L164 61"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Hand-drawn hearts */}

        <svg
          className="
            customer-scrapbook-doodle
            customer-doodle-heart
          "
          viewBox="0 0 100 100"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="
              M50 85
              C30 65 8 48 13 28
              C18 8 40 8 50 31
              C60 7 84 11 89 30
              C94 48 73 69 50 85
            "
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Customer photographs */}

        <div className="customer-scrapbook-grid">
          {featuredCustomerMoments.map(
            (moment, index) => {
              const style = {
                "--customer-rotation":
                  `${moment.rotation}deg`,
              } as CSSProperties;

              return (
                <div
                  key={moment.id}
                  className={`
                    customer-photo-position
                    customer-photo-position-${index + 1}
                  `}
                >
                  <div className="customer-photo-motion">
                    <div className="customer-photo-parallax">

                      <figure
                        className="customer-polaroid"
                        style={style}
                      >
                        {/* Paper tape */}

                        <div
                          className="customer-polaroid-tape"
                          aria-hidden="true"
                        />

                        {/* Photograph */}

                        <div className="customer-polaroid-image">
                          <Image
                            src={moment.image}
                            alt={moment.alt}
                            width={900}
                            height={1100}
                            unoptimized
                            draggable={false}
                          />
                        </div>

                        {/* Handwritten caption */}

                        <figcaption className="customer-polaroid-caption">
                          {moment.caption}
                        </figcaption>

                        <p className="customer-polaroid-description">
                          {moment.description}
                        </p>
                      </figure>

                    </div>
                  </div>
                </div>
              );
            }
          )}
        </div>

        {/* Decorative handwritten message */}

        <div
          className="
            customer-scrapbook-doodle
            customer-doodle-bottom
          "
          aria-hidden="true"
        >
          Happiness is homemade.
        </div>
      </div>

      {/* =================================
          BOTTOM CONTENT
      ================================= */}

      <div className="customer-scrapbook-footer">
        <p className="customer-footer-note customer-footer-reveal">
          Little bites. Big smiles.
        </p>

        <p className="customer-footer-description customer-footer-reveal">
          A little sweetness makes every day
          worth celebrating.
        </p>

        <Link
          href="/customers"
          className="customer-scrapbook-button customer-footer-reveal"
        >
          Explore our sweet moments

          <ArrowUpRight size={22} />
        </Link>
      </div>
    </section>
  );
}