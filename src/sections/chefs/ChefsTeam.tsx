"use client";

import Image from "next/image";

import { useRef } from "react";

import { gsap, useGSAP } from "@/lib/gsap";

import { chefProfiles } from "@/data/chefs";

export default function ChefsTeam() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            ".chefs-team-heading-reveal",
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
                trigger: sectionRef.current,
                start: "top 80%",
                once: true,
              },
            }
          );

          const profiles =
            gsap.utils.toArray<HTMLElement>(
              ".chefs-profile"
            );

          profiles.forEach((profile) => {
            const portrait =
              profile.querySelector(
                ".chefs-profile-mask"
              );

            const content =
              profile.querySelectorAll(
                ".chefs-profile-reveal"
              );

            const timeline = gsap.timeline({
              scrollTrigger: {
                trigger: profile,
                start: "top 85%",
                once: true,
              },
            });

            if (portrait) {
              timeline.fromTo(
                portrait,
                {
                  clipPath:
                    "inset(100% 0% 0% 0%)",
                },
                {
                  clipPath:
                    "inset(0% 0% 0% 0%)",

                  duration: 1.4,

                  ease: "power4.inOut",
                }
              );
            }

            timeline.fromTo(
              content,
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
              },
              0.4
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
      id="our-chefs-team"
      className="chefs-team-section"
    >
      <header className="chefs-team-header">
        <p className="chefs-page-eyebrow chefs-team-heading-reveal">
          PASSION IN EVERY CREATION
        </p>

        <h2 className="chefs-section-heading chefs-team-heading-reveal">
          Meet the makers
          <br />
          <em>of happiness.</em>
        </h2>
      </header>

      <div className="chefs-team-grid">
        {chefProfiles.map((chef, index) => (
          <article
            key={chef.id}
            className={`
              chefs-profile
              chefs-profile-${index + 1}
            `}
          >
            {/* Chef portrait */}

            <div className="chefs-profile-visual">
              <div
                className="chefs-profile-outline"
                aria-hidden="true"
              />

              <div className="chefs-profile-mask">
                <div className="chefs-profile-image">
                  <Image
                    src={chef.image}
                    alt={chef.alt}
                    width={1024}
                    height={1536}
                    unoptimized
                    draggable={false}
                  />
                </div>
              </div>
            </div>

            {/* Chef details */}

            <div className="chefs-profile-content">
              <p className="chefs-profile-role chefs-profile-reveal">
                {chef.role}
              </p>

              <h3 className="chefs-profile-title chefs-profile-reveal">
                {chef.title}
              </h3>

              <p className="chefs-profile-description chefs-profile-reveal">
                {chef.description}
              </p>

              <div className="chefs-profile-specialties chefs-profile-reveal">
                {chef.specialties.map((specialty) => (
                  <span key={specialty}>
                    {specialty}
                  </span>
                ))}
              </div>

              <p className="chefs-profile-note chefs-profile-reveal">
                {chef.handwritten}
              </p>
            </div>
          </article>
        ))}
      </div>

      <p className="chefs-profile-disclosure">
        Illustrative chef profiles and photography.
      </p>
    </section>
  );
}