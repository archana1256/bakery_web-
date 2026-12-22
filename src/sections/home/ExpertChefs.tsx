"use client";

import Image from "next/image";
import Link from "next/link";

import { useRef } from "react";

import { ArrowUpRight } from "lucide-react";

import { gsap, useGSAP } from "@/lib/gsap";

import { chefEditorial } from "@/data/chefs";

export default function ExpertChefs() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          /* =================================
             SECTION HEADING REVEAL
          ================================= */

          gsap.fromTo(
            ".chef-heading-reveal",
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
                start: "top 82%",
                once: true,
              },
            }
          );

          /* =================================
             MAIN PORTRAIT REVEAL
          ================================= */

          const portraitTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: ".chef-editorial-visual",
              start: "top 82%",
              once: true,
            },
          });

          portraitTimeline.fromTo(
            ".chef-portrait-mask",
            {
              clipPath: "inset(100% 0% 0% 0%)",
            },
            {
              clipPath: "inset(0% 0% 0% 0%)",

              duration: 1.5,

              ease: "power4.inOut",
            }
          );

          portraitTimeline.fromTo(
            ".chef-portrait-image img",
            {
              scale: 1.2,
            },
            {
              scale: 1,

              duration: 1.8,

              ease: "power3.out",
            },
            0
          );

          /* =================================
             OVERLAPPING PHOTOGRAPH
          ================================= */

          portraitTimeline.fromTo(
            ".chef-detail-motion",
            {
              x: 65,
              y: 80,

              opacity: 0,
              rotation: 12,
              scale: 0.85,
            },
            {
              x: 0,
              y: 0,

              opacity: 1,
              rotation: 0,
              scale: 1,

              duration: 1.3,

              ease: "power3.out",

              clearProps: "transform",
            },
            0.6
          );

          /* =================================
             EDITORIAL TEXT REVEAL
          ================================= */

          gsap.fromTo(
            ".chef-content-reveal",
            {
              y: 35,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,

              duration: 0.95,
              stagger: 0.13,

              ease: "power3.out",

              scrollTrigger: {
                trigger: ".chef-editorial-content",
                start: "top 80%",
                once: true,
              },
            }
          );

          /* =================================
             SUBTLE PARALLAX
          ================================= */

          const desktopMedia = gsap.matchMedia();

          desktopMedia.add(
            "(min-width: 768px)",
            () => {
              gsap.fromTo(
                ".chef-portrait-parallax",
                {
                  y: 20,
                },
                {
                  y: -30,

                  ease: "none",

                  scrollTrigger: {
                    trigger: ".chef-editorial-layout",
                    start: "top bottom",
                    end: "bottom top",

                    scrub: 1.5,
                  },
                }
              );

              gsap.fromTo(
                ".chef-detail-parallax",
                {
                  y: -15,
                },
                {
                  y: 35,

                  ease: "none",

                  scrollTrigger: {
                    trigger: ".chef-editorial-layout",
                    start: "top bottom",
                    end: "bottom top",

                    scrub: 1.8,
                  },
                }
              );
            }
          );

          /* =================================
             CLOSING STATEMENT
          ================================= */

          gsap.fromTo(
            ".chef-closing-reveal",
            {
              y: 25,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,

              duration: 1,

              ease: "power3.out",

              scrollTrigger: {
                trigger: ".chef-editorial-closing",
                start: "top 90%",
                once: true,
              },
            }
          );

          return () => desktopMedia.revert();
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
      id="expert-chefs"
      className="chef-editorial-section"
    >
      {/* =================================
          SECTION HEADING
      ================================= */}

      <header className="chef-editorial-header">
        <p className="chef-editorial-eyebrow chef-heading-reveal">
          {chefEditorial.eyebrow}
        </p>

        <h2 className="chef-editorial-heading">
          <span className="chef-heading-reveal">
            {chefEditorial.heading.first}
          </span>

          <em className="chef-heading-reveal">
            {chefEditorial.heading.second}
          </em>
        </h2>
      </header>

      {/* =================================
          MAIN EDITORIAL LAYOUT
      ================================= */}

      <div className="chef-editorial-layout">

        {/* LEFT — PHOTOGRAPHY */}

        <div className="chef-editorial-visual">

          {/* Decorative arch outline */}

          <div
            className="chef-portrait-outline"
            aria-hidden="true"
          />

          {/* Main chef photograph */}

          <div className="chef-portrait-parallax">
            <div className="chef-portrait-mask">
              <div className="chef-portrait-image">
                <Image
                  src={chefEditorial.images.portrait}
                  alt="A chef working in a professional kitchen"
                  width={1000}
                  height={1300}
                  unoptimized
                  draggable={false}
                />
              </div>
            </div>
          </div>

          {/* Overlapping craftsmanship photograph */}

          <div className="chef-detail-position">
            <div className="chef-detail-motion">
              <div className="chef-detail-parallax">

                <figure className="chef-detail-frame">

                  <div
                    className="chef-detail-tape"
                    aria-hidden="true"
                  />

                  <div className="chef-detail-image">
                    <Image
                      src={chefEditorial.images.craftsmanship}
                      alt="Behind the scenes of the baking process"
                      width={700}
                      height={600}
                      unoptimized
                      draggable={false}
                    />
                  </div>

                  <figcaption className="chef-detail-caption">
                    {chefEditorial.imageCaption}
                  </figcaption>

                </figure>

              </div>
            </div>
          </div>

          {/* Handwritten decorative arrow */}

          <svg
            className="chef-editorial-arrow"
            viewBox="0 0 160 100"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="
                M10 15
                C45 5 100 10 95 45
                C90 75 50 60 65 35
                C80 10 125 45 145 85
              "
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="6 6"
            />

            <path
              d="M126 78 L145 85 L146 65"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

        </div>

        {/* RIGHT — EDITORIAL CONTENT */}

        <div className="chef-editorial-content">

          <p className="chef-content-eyebrow chef-content-reveal">
            {chefEditorial.introduction}
          </p>

          <h3 className="chef-content-title">
            <span className="chef-content-reveal">
              {chefEditorial.title.first}
            </span>

            <em className="chef-content-reveal">
              {chefEditorial.title.second}
            </em>
          </h3>

          <p className="chef-content-description chef-content-reveal">
            {chefEditorial.description}
          </p>

          <p className="chef-content-description chef-content-reveal">
            {chefEditorial.secondaryDescription}
          </p>

          <div className="chef-content-divider chef-content-reveal" />

          <p className="chef-content-handwritten chef-content-reveal">
            {chefEditorial.handwritten}
          </p>

          <Link
            href="/chefs"
            className="chef-editorial-button chef-content-reveal"
          >
            Meet our chefs

            <ArrowUpRight size={23} />
          </Link>

        </div>
      </div>

      {/* =================================
          CLOSING STATEMENT
      ================================= */}

      <div className="chef-editorial-closing">
        <div className="chef-closing-line" />

        <p className="chef-closing-reveal">
          {chefEditorial.closingStatement}
        </p>

        <div className="chef-closing-line" />
      </div>

    </section>
  );
}