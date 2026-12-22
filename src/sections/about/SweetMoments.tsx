"use client";

import Image from "next/image";
import Link from "next/link";

import { useRef } from "react";

import { ArrowUpRight } from "lucide-react";

import { gsap, useGSAP } from "@/lib/gsap";

import {
  brandStory,
  sweetOccasions,
} from "@/data/about";

export default function SweetMoments() {
  const sectionRef = useRef<HTMLElement>(null);

  const moments = brandStory.moments;

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            ".about-moments-reveal",
            {
              y: 40,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,

              duration: 1,

              stagger: 0.13,

              ease: "power3.out",

              scrollTrigger: {
                trigger: ".about-moments-content",
                start: "top 80%",
                once: true,
              },
            }
          );

          gsap.fromTo(
            ".about-moments-mask",
            {
              clipPath: "inset(100% 0% 0% 0%)",
            },
            {
              clipPath: "inset(0% 0% 0% 0%)",

              duration: 1.4,

              ease: "power4.inOut",

              scrollTrigger: {
                trigger: ".about-moments-visual",
                start: "top 85%",
                once: true,
              },
            }
          );

          gsap.fromTo(
            ".about-moments-image img",
            {
              yPercent: -4,
            },
            {
              yPercent: 4,

              ease: "none",

              scrollTrigger: {
                trigger: ".about-moments-visual",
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
      className="about-moments-section"
    >
      <div className="about-moments-layout">
        {/* Editorial content */}

        <div className="about-moments-content">
          <p className="about-eyebrow about-moments-reveal">
            {moments.eyebrow}
          </p>

          <h2 className="about-section-heading about-moments-reveal">
            {moments.title.first}

            <em>
              {moments.title.second}
            </em>
          </h2>

          <div className="about-story-paragraphs">
            {moments.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="about-moments-reveal"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Celebration occasions */}

          <div className="about-occasions about-moments-reveal">
            {sweetOccasions.map((occasion) => (
              <span key={occasion}>
                {occasion}
              </span>
            ))}
          </div>

          <p className="about-story-note about-moments-reveal">
            {moments.handwritten}
          </p>

          <Link
            href="/customers"
            className="about-primary-button about-moments-reveal"
          >
            Explore sweet moments

            <ArrowUpRight size={22} />
          </Link>
        </div>

        {/* Celebration photograph */}

        <div className="about-moments-visual">
          <div
            className="about-moments-outline"
            aria-hidden="true"
          />

          <div className="about-moments-mask">
            <div className="about-moments-image">
              <Image
                src={moments.image}
                alt={moments.imageAlt}
                width={1024}
                height={1365}
                unoptimized
                draggable={false}
              />
            </div>
          </div>

          <div className="about-moments-stamp">
            <svg
              viewBox="0 0 160 160"
              aria-hidden="true"
            >
              <circle
                cx="80"
                cy="80"
                r="73"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="3 4"
              />

              <circle
                cx="80"
                cy="80"
                r="63"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
            </svg>

            <div className="about-stamp-content">
              <span>THE GOOD</span>

              <strong>Mood</strong>

              <span>BAKERY</span>
            </div>
          </div>

          <p className="about-moments-image-note">
            Happiness is meant to be shared.
          </p>
        </div>
      </div>
    </section>
  );
}