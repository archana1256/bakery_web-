"use client";

import { useRef } from "react";

import {
  MessageCircle,
  Cake,
  Heart,
} from "lucide-react";

import { gsap, useGSAP } from "@/lib/gsap";

import {
  cakeOrderSteps,
} from "@/data/custom-cakes";

const icons = [
  MessageCircle,
  Cake,
  Heart,
];

export default function CakeOrderProcess() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: ".cc-process-grid",
              start: "top 80%",
              once: true,
            },
          });

          timeline.fromTo(
            ".cc-process-line",
            {
              scaleX: 0,
            },
            {
              scaleX: 1,
              duration: 1.5,
              ease: "power2.inOut",
            }
          );

          timeline.fromTo(
            ".cc-process-step",
            {
              opacity: 0,
              y: 30,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              stagger: 0.2,
              ease: "power3.out",
            },
            0.15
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
      className="cc-process-section"
    >
      <header className="cc-section-header">
        <p className="cc-eyebrow">
          GOOD THINGS TAKE A LITTLE LOVE
        </p>

        <h2 className="cc-section-heading">
          From imagination

          <em>to celebration.</em>
        </h2>

        <p>
          Three lovely little steps to something
          wonderfully sweet.
        </p>
      </header>

      <div className="cc-process-grid">
        <div
          className="cc-process-line"
          aria-hidden="true"
        />

        {cakeOrderSteps.map((step, index) => {
          const Icon = icons[index];

          return (
            <article
              key={step.number}
              className="cc-process-step"
            >
              <div className="cc-process-icon">
                <Icon
                  size={44}
                  strokeWidth={1.3}
                />

                <span>{step.number}</span>
              </div>

              <h3>{step.title}</h3>

              <p>{step.description}</p>

              <span className="cc-handwritten">
                {step.note}
              </span>
            </article>
          );
        })}
      </div>
    </section>
  );
}