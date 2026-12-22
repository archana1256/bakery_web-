"use client";

import Image from "next/image";
import Link from "next/link";

import { useRef } from "react";

import {
  ArrowUpRight,
  Clock,
} from "lucide-react";

import { gsap, useGSAP } from "@/lib/gsap";

import {
  bakeryVisit,
  openingHours,
} from "@/data/contact";

export default function VisitBakery() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            ".bc-visit-image-mask",
            {
              clipPath: "inset(100% 0% 0% 0%)",
            },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.4,
              ease: "power4.inOut",

              scrollTrigger: {
                trigger: ".bc-visit-visual",
                start: "top 85%",
                once: true,
              },
            }
          );

          gsap.fromTo(
            ".bc-visit-reveal",
            {
              y: 35,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              stagger: 0.13,
              ease: "power3.out",

              scrollTrigger: {
                trigger: ".bc-visit-content",
                start: "top 80%",
                once: true,
              },
            }
          );

          gsap.fromTo(
            ".bc-display-image",
            {
              scale: 1.13,
            },
            {
              scale: 1,
              ease: "none",

              scrollTrigger: {
                trigger: ".bc-display-mask",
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
      className="bc-visit-section"
      id="visit-bakery"
    >
      <div className="bc-visit-layout">
        <div className="bc-visit-content">
          <p className="bc-eyebrow bc-visit-reveal">
            {bakeryVisit.eyebrow}
          </p>

          <h2 className="bc-section-heading bc-visit-reveal">
            {bakeryVisit.heading.first}

            <em>
              {bakeryVisit.heading.second}
            </em>
          </h2>

          <p className="bc-visit-description bc-visit-reveal">
            {bakeryVisit.description}
          </p>

          <p className="bc-visit-description bc-visit-reveal">
            {bakeryVisit.secondaryDescription}
          </p>

          <div className="bc-opening-hours bc-visit-reveal">
            <div className="bc-hours-heading">
              <Clock
                size={25}
                strokeWidth={1.5}
              />

              <h3>Opening hours</h3>
            </div>

            {openingHours.length > 0 ? (
              <dl className="bc-hours-list">
                {openingHours.map((item) => (
                  <div key={item.days}>
                    <dt>{item.days}</dt>

                    <dd>{item.hours}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p>
                Please contact us to confirm
                opening hours before your visit.
              </p>
            )}
          </div>

          <a
            href="#bakery-location"
            className="bc-button bc-visit-reveal"
          >
            Plan your visit

            <ArrowUpRight size={22} />
          </a>
        </div>

        <figure className="bc-visit-visual">
          <div
            className="bc-visit-image-outline"
            aria-hidden="true"
          />

          <div className="bc-visit-image-mask">
            <Image
              src={bakeryVisit.images.interior}
              alt="A warm bakery interior with inviting seating and freshly baked desserts"
              width={1024}
              height={1365}
              unoptimized
            />
          </div>

          <figcaption className="bc-handwritten">
            {bakeryVisit.note}
          </figcaption>
        </figure>
      </div>

      {/* Wide bakery display photograph */}

      <div className="bc-display-section">
        <header className="bc-centered-header">
          <p className="bc-eyebrow">
            THE LITTLE THINGS THAT MAKE US HAPPY
          </p>

          <h2 className="bc-section-heading">
            Freshly baked.

            <em>Every lovely day.</em>
          </h2>
        </header>

        <div className="bc-display-mask">
          <Image
            src={bakeryVisit.images.display}
            alt="A bakery display filled with freshly baked pastries, cakes and desserts"
            width={1920}
            height={1080}
            className="bc-display-image"
            unoptimized
          />
        </div>

        <div className="bc-display-caption">
          <p className="bc-handwritten">
            Happiness looks a little like this.
          </p>

          <Link
            href="/menu"
            className="bc-text-link"
          >
            Explore our menu

            <ArrowUpRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}