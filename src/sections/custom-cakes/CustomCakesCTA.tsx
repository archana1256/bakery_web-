"use client";

import Image from "next/image";
import Link from "next/link";

import { useRef } from "react";

import { ArrowUpRight } from "lucide-react";

import { gsap, useGSAP } from "@/lib/gsap";

import { images } from "@/data/images";

export default function CustomCakesCTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            ".cc-cta-reveal",
            {
              opacity: 0,
              y: 35,
            },
            {
              opacity: 1,
              y: 0,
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
      className="cc-final-cta"
    >
      <div
        className="cc-cta-berry cc-cta-berry-one"
        aria-hidden="true"
      >
        <Image
          src={images.ingredients.strawberryHalf}
          alt=""
          width={300}
          height={300}
          unoptimized
        />
      </div>

      <div
        className="cc-cta-berry cc-cta-berry-two"
        aria-hidden="true"
      >
        <Image
          src={images.ingredients.blueberry}
          alt=""
          width={150}
          height={150}
          unoptimized
        />
      </div>

      <div
        className="cc-cta-berry cc-cta-berry-three"
        aria-hidden="true"
      >
        <Image
          src={images.ingredients.mint}
          alt=""
          width={200}
          height={200}
          unoptimized
        />
      </div>

      <div className="cc-final-cta-content">
        <p className="cc-eyebrow cc-cta-reveal">
          LET'S MAKE SOMETHING BEAUTIFUL
        </p>

        <h2 className="cc-cta-heading">
          <span className="cc-cta-reveal">
            Big moments.
          </span>

          <em className="cc-cta-reveal">
            Sweeter memories.
          </em>
        </h2>

        <p className="cc-cta-description cc-cta-reveal">
          Whatever you're celebrating, let's make
          it a little more magical, a little more
          personal and a whole lot sweeter.
        </p>

        <div className="cc-cta-actions cc-cta-reveal">
          <a
            href="#cake-builder"
            className="cc-button cc-button-light"
          >
            Create your dream cake

            <ArrowUpRight size={22} />
          </a>

          <Link
            href="/contact"
            className="cc-button cc-button-outline"
          >
            Talk to us

            <ArrowUpRight size={22} />
          </Link>
        </div>

        <p className="cc-handwritten cc-cta-reveal">
          Made with love, just for you.
        </p>
      </div>
    </section>
  );
}