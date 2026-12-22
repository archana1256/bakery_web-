"use client";

import Image from "next/image";

import { useRef } from "react";

import { ArrowUpRight } from "lucide-react";

import { gsap, useGSAP } from "@/lib/gsap";

import { cakeOccasions } from "@/data/custom-cakes";

import type { CakeOccasion } from "@/types/custom-cake";

interface CakeOccasionsProps {
  onSelect: (occasion: CakeOccasion) => void;
}

export default function CakeOccasions({
  onSelect,
}: CakeOccasionsProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const cards =
            gsap.utils.toArray<HTMLElement>(
              ".cc-occasion-card"
            );

          cards.forEach((card) => {
            gsap.fromTo(
              card,
              {
                y: 55,
                opacity: 0,
              },
              {
                y: 0,
                opacity: 1,
                duration: 1.1,
                ease: "power3.out",

                scrollTrigger: {
                  trigger: card,
                  start: "top 88%",
                  once: true,
                },
              }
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
      className="cc-occasions"
      id="cake-occasions"
    >
      <header className="cc-section-header">
        <p className="cc-eyebrow">
          EVERY MOMENT DESERVES A LITTLE SWEETNESS
        </p>

        <h2 className="cc-section-heading">
          A cake for

          <em>every occasion.</em>
        </h2>

        <p>
          Big celebrations, little surprises and
          everything in between.
        </p>
      </header>

      <div className="cc-occasion-grid">
        {cakeOccasions.map((item, index) => (
          <article
            key={item.id}
            className={`cc-occasion-card cc-occasion-card-${index + 1}`}
          >
            <a
              href="#cake-builder"
              className="cc-occasion-visual"
              onClick={() => onSelect(item.occasion)}
              aria-label={`Customise a cake for ${item.occasion}`}
            >
              <div className="cc-occasion-image">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={1024}
                  height={1365}
                  unoptimized
                  draggable={false}
                />
              </div>

              <span className="cc-occasion-arrow">
                <ArrowUpRight size={25} />
              </span>
            </a>

            <div className="cc-occasion-content">
              <h3>{item.name}</h3>

              <p>{item.description}</p>

              <span className="cc-handwritten">
                {item.note}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}