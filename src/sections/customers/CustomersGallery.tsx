"use client";

import Image from "next/image";

import { useRef } from "react";

import type { CSSProperties } from "react";

import { gsap, useGSAP } from "@/lib/gsap";

import {
  customerMoments,
  type CustomerMoment,
} from "@/data/customers";

interface MomentPhotoProps {
  moment: CustomerMoment;
  index: number;
}

function MomentPhoto({
  moment,
  index,
}: MomentPhotoProps) {
  const style = {
    "--moment-rotation": `${moment.rotation}deg`,
  } as CSSProperties;

  return (
    <article
      className={`
        moments-photo-card
        moments-photo-card-${index + 1}
      `}
      style={style}
    >
      <div className="moments-photo-motion">

        <figure className="moments-photo-frame">

          <div
            className="moments-photo-tape"
            aria-hidden="true"
          />

          <div className="moments-photo-image">
            <Image
              src={moment.image}
              alt={moment.alt}
              width={1000}
              height={1200}
              unoptimized
              draggable={false}
            />
          </div>

          <figcaption className="moments-photo-caption">
            {moment.caption}
          </figcaption>

        </figure>

        <div className="moments-photo-details">
          <p className="moments-photo-category">
            {moment.category}
          </p>

          <p className="moments-photo-description">
            {moment.description}
          </p>
        </div>

      </div>
    </article>
  );
}

export default function CustomersGallery() {
  const sectionRef = useRef<HTMLElement>(null);

  const firstMoments =
    customerMoments.slice(0, 2);

  const remainingMoments =
    customerMoments.slice(2);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          /* Photograph entrance */

          const photographs =
            gsap.utils.toArray<HTMLElement>(
              ".moments-photo-motion"
            );

          photographs.forEach(
            (photograph, index) => {
              gsap.fromTo(
                photograph,
                {
                  x: index % 2 === 0 ? -55 : 55,
                  y: 60,
                  opacity: 0,
                  scale: 0.94,
                },
                {
                  x: 0,
                  y: 0,
                  opacity: 1,
                  scale: 1,

                  duration: 1.25,

                  ease: "power3.out",

                  scrollTrigger: {
                    trigger: photograph,
                    start: "top 85%",
                    once: true,
                  },

                  clearProps: "transform",
                }
              );
            }
          );

          /* Statement reveal */

          gsap.fromTo(
            ".moments-statement-reveal",
            {
              y: 35,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,

              duration: 1.1,
              stagger: 0.15,

              ease: "power3.out",

              scrollTrigger: {
                trigger: ".moments-statement",
                start: "top 80%",
                once: true,
              },
            }
          );

          /* Decorative hearts */

          gsap.to(
            ".moments-statement-heart",
            {
              rotation: 12,
              y: -10,

              duration: 2.5,

              repeat: -1,
              yoyo: true,

              ease: "sine.inOut",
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
      id="sweet-moments-gallery"
      className="moments-gallery"
    >
      {/* Gallery introduction */}

      <header className="moments-gallery-header">
        <p>THE LITTLE THINGS IN LIFE</p>

        <h2>
          A collection of
          <br />
          <em>happy little moments.</em>
        </h2>
      </header>

      {/* First two photographs */}

      <div className="moments-gallery-grid">
        {firstMoments.map((moment, index) => (
          <MomentPhoto
            key={moment.id}
            moment={moment}
            index={index}
          />
        ))}
      </div>

      {/* Editorial statement */}

      <div className="moments-statement">

        <svg
          className="moments-statement-heart"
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
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <p className="moments-statement-eyebrow moments-statement-reveal">
          A LITTLE REMINDER
        </p>

        <h2 className="moments-statement-reveal">
          Some memories
          <br />
          <em>taste sweeter than others.</em>
        </h2>

        <p className="moments-statement-note moments-statement-reveal">
          Share the sweetness.
        </p>

      </div>

      {/* Remaining photographs */}

      <div className="moments-gallery-grid moments-gallery-grid-bottom">
        {remainingMoments.map((moment, index) => (
          <MomentPhoto
            key={moment.id}
            moment={moment}
            index={index + 2}
          />
        ))}
      </div>

      {/* Image disclosure */}

      <p className="moments-gallery-disclosure">
        Illustrative imagery celebrating the
        joy of sharing something sweet.
      </p>
    </section>
  );
}