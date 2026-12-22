"use client";

import Image from "next/image";
import Link from "next/link";

import { useRef } from "react";

import { ArrowUpRight } from "lucide-react";

import { gsap, useGSAP } from "@/lib/gsap";

import { brandStory } from "@/data/about";

export default function OurBeginning() {
  const sectionRef = useRef<HTMLElement>(null);

  const story = brandStory.beginning;

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            ".about-beginning-photo",
            {
              y: 70,
              rotation: -9,
              opacity: 0,
            },
            {
              y: 0,
              rotation: -3,
              opacity: 1,

              duration: 1.5,

              ease: "power3.out",

              scrollTrigger: {
                trigger: ".about-beginning-visual",
                start: "top 85%",
                once: true,
              },
            }
          );

          gsap.fromTo(
            ".about-beginning-reveal",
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
                trigger: ".about-beginning-content",
                start: "top 80%",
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
      id="our-beginning"
      className="about-beginning-section"
    >
      <div className="about-beginning-layout">
        {/* Story photograph */}

        <div className="about-beginning-visual">
          <div
            className="about-beginning-outline"
            aria-hidden="true"
          />

          <figure className="about-beginning-photo">
            <div
              className="about-paper-tape"
              aria-hidden="true"
            />

            <div className="about-beginning-image">
              <Image
                src={story.image}
                alt={story.imageAlt}
                width={1024}
                height={1365}
                unoptimized
                draggable={false}
              />
            </div>

            <figcaption>
              {story.handwritten}
            </figcaption>
          </figure>

          {/* Hand-drawn decorative arrow */}

          <svg
            className="about-beginning-arrow"
            width="170"
            height="90"
            viewBox="0 0 170 90"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M5 15 C40 -5 100 15 75 45 C50 70 45 20 100 35 C125 42 145 60 160 78"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="6 6"
            />

            <path
              d="M143 76 L160 78 L156 60"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Editorial content */}

        <div className="about-beginning-content">
          <p className="about-eyebrow about-beginning-reveal">
            {story.eyebrow}
          </p>

          <h2 className="about-section-heading about-beginning-reveal">
            {story.title.first}

            <em>
              {story.title.second}
            </em>
          </h2>

          <div className="about-story-paragraphs">
            {story.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="about-beginning-reveal"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="about-story-divider about-beginning-reveal" />

          <p className="about-story-note about-beginning-reveal">
            A little sweetness goes a long way.
          </p>

          <Link
            href="/chefs"
            className="about-primary-button about-beginning-reveal"
          >
            Meet our lovely makers

            <ArrowUpRight size={22} />
          </Link>
        </div>
      </div>
    </section>
  );
}