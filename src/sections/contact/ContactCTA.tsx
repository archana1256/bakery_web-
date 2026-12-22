"use client";

import Image from "next/image";
import Link from "next/link";

import { useRef } from "react";

import { ArrowUpRight } from "lucide-react";

import { gsap, useGSAP } from "@/lib/gsap";

import { images } from "@/data/images";

export default function ContactCTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            ".bc-cta-reveal",
            {
              y: 35,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 1.1,
              stagger: 0.13,
              ease: "power3.out",

              scrollTrigger: {
                trigger: sectionRef.current,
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
      className="bc-final-cta"
    >
      <div
        className="bc-cta-ring bc-cta-ring-one"
        aria-hidden="true"
      />

      <div
        className="bc-cta-ring bc-cta-ring-two"
        aria-hidden="true"
      />

      <Image
        src={images.ingredients.strawberryHalf}
        alt=""
        width={300}
        height={300}
        className="bc-cta-berry bc-cta-berry-one"
        unoptimized
      />

      <Image
        src={images.ingredients.blueberry}
        alt=""
        width={150}
        height={150}
        className="bc-cta-berry bc-cta-berry-two"
        unoptimized
      />

      <Image
        src={images.ingredients.mint}
        alt=""
        width={200}
        height={200}
        className="bc-cta-berry bc-cta-berry-three"
        unoptimized
      />

      <div className="bc-cta-content">
        <p className="bc-eyebrow bc-cta-reveal">
          UNTIL WE MEET AGAIN
        </p>

        <h2 className="bc-cta-heading">
          <span className="bc-cta-reveal">
            See you on
          </span>

          <em className="bc-cta-reveal">
            the sweet side.
          </em>
        </h2>

        <p className="bc-cta-description bc-cta-reveal">
          Here's to good conversations, beautiful
          celebrations and all the little things
          that make life sweeter.
        </p>

        <div className="bc-cta-actions bc-cta-reveal">
          <Link
            href="/menu"
            className="bc-button bc-button-light"
          >
            Find your favourite

            <ArrowUpRight size={22} />
          </Link>

          <Link
            href="/custom-cakes"
            className="bc-button bc-button-outline"
          >
            Plan something special

            <ArrowUpRight size={22} />
          </Link>
        </div>

        <p className="bc-handwritten bc-cta-reveal">
          With love, Crumbs & Berries.
        </p>
      </div>
    </section>
  );
}