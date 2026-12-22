"use client";

import Image from "next/image";
import Link from "next/link";

import { useRef, useId } from "react";

import { ArrowUpRight } from "lucide-react";

import { gsap, useGSAP } from "@/lib/gsap";

const ingredients = [
  {
    name: "Strawberry",
    image: "/images/ingredients/strawberry.webp",
    angle: -90,
    size: 112,
  },
  {
    name: "Blueberry",
    image: "/images/ingredients/blueberry.webp",
    angle: -30,
    size: 78,
  },
  {
    name: "Blackberry",
    image: "/images/ingredients/blackberry.webp",
    angle: 30,
    size: 95,
  },
  {
    name: "Strawberry",
    image: "/images/ingredients/strawberry-half.webp",
    angle: 90,
    size: 110,
  },
  {
    name: "Raspberry",
    image: "/images/ingredients/raspberry.webp",
    angle: 150,
    size: 95,
  },
  {
    name: "Fresh mint",
    image: "/images/ingredients/mint.webp",
    angle: 210,
    size: 100,
  },
];

export default function OurIngredients() {
  const sectionRef = useRef<HTMLElement>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);

  const circleId = useId();

  useGSAP(
    () => {
      const section = sectionRef.current;
      const wheel = wheelRef.current;
      const orbit = orbitRef.current;

      if (!section || !wheel || !orbit) return;

      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          /* Wheel entrance */

          gsap.fromTo(
            wheel,
            {
              scale: 0.78,
              opacity: 0,
            },
            {
              scale: 1,
              opacity: 1,
              duration: 1.5,
              ease: "power3.out",

              scrollTrigger: {
                trigger: section,
                start: "top 85%",
                once: true,
              },
            }
          );

          /* Scroll-controlled rotation */

          const rotation = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.5,
              invalidateOnRefresh: true,
            },
          });

          rotation.fromTo(
            orbit,
            {
              rotation: -60,
            },
            {
              rotation: 120,
              ease: "none",
            },
            0
          );

          /* Keep ingredients upright */

          rotation.fromTo(
            ".ingredient-wheel-upright",
            {
              rotation: 60,
            },
            {
              rotation: -120,
              ease: "none",
            },
            0
          );

          /* Side content entrance */

          gsap.fromTo(
            ".ingredient-wheel-reveal",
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
                trigger: section,
                start: "top 70%",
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
      id="our-ingredients"
      className="ingredient-wheel-section"
    >
      {/* Decorative background rings */}

      <div
        className="ingredient-wheel-background"
        aria-hidden="true"
      />

      {/* Left editorial content */}

      <div className="ingredient-wheel-side ingredient-wheel-left">
        <span className="ingredient-wheel-kicker ingredient-wheel-reveal">
          FROM NATURE, WITH LOVE
        </span>

        <h3 className="ingredient-wheel-reveal">
          Nature&apos;s
          <br />
          <em>little gifts.</em>
        </h3>

        <p className="ingredient-wheel-reveal">
          Bright berries, delicate flavours
          and little ingredients that make
          all the difference.
        </p>

        <span
          className="ingredient-wheel-handwritten ingredient-wheel-reveal"
        >
          A little bit of magic!
        </span>
      </div>

      {/* Main circular composition */}

      <div
        ref={wheelRef}
        className="ingredient-wheel"
      >
        <div className="ingredient-wheel-outer-ring" />

        <div className="ingredient-wheel-pink-ring" />

        {/* Rotating layer */}

        <div
          ref={orbitRef}
          className="ingredient-wheel-orbit"
        >
          {/* Circular typography */}

          <svg
            viewBox="0 0 600 600"
            className="ingredient-wheel-type"
            aria-hidden="true"
          >
            <defs>
              <path
                id={circleId}
                d="
                  M 300,300
                  m -218,0
                  a 218,218 0 1,1 436,0
                  a 218,218 0 1,1 -436,0
                "
              />
            </defs>

            <text
              textLength={1370}
              lengthAdjust="spacing"
            >
              <textPath href={`#${circleId}`}>
                FRESHLY PICKED ✳ MADE WITH LOVE ✳
                BERRY DELICIOUS ✳ SWEET BY NATURE ✳
              </textPath>
            </text>
          </svg>

          {/* Ingredient images */}

          {ingredients.map((ingredient) => {
            const radians =
              (ingredient.angle * Math.PI) / 180;

            const left =
              50 + 46 * Math.cos(radians);

            const top =
              50 + 46 * Math.sin(radians);

            return (
              <div
                key={ingredient.image}
                className="ingredient-wheel-item"
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                  width: `${(ingredient.size / 600) * 100}%`,
                }}
              >
                <div className="ingredient-wheel-upright">
                  <div className="ingredient-wheel-image">
                    <Image
                      src={ingredient.image}
                      alt={ingredient.name}
                      width={400}
                      height={400}
                      unoptimized
                      draggable={false}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Stationary centre */}

        <div className="ingredient-wheel-centre">
          <span className="ingredient-wheel-centre-star">
            ✳
          </span>

          <span className="ingredient-wheel-kicker">
            THE GOOD STUFF
          </span>

          <h2>
            Good things.
            <br />
            <em>Sweet things.</em>
          </h2>

          <p>
            Every bite begins with
            <br />
            something good.
          </p>

          <span className="ingredient-wheel-centre-star">
            ✳
          </span>
        </div>
      </div>

      {/* Right editorial content */}

      <div className="ingredient-wheel-side ingredient-wheel-right">
        <span className="ingredient-wheel-kicker ingredient-wheel-reveal">
          GOOD MOOD FOOD
        </span>

        <h3 className="ingredient-wheel-reveal">
          Simply
          <br />
          <em>delicious.</em>
        </h3>

        <p className="ingredient-wheel-reveal">
          A thoughtful combination of
          textures, flavours and sweetness
          in every little creation.
        </p>

        <Link
          href="/menu"
          className="ingredient-wheel-link ingredient-wheel-reveal"
        >
          Discover our flavours

          <ArrowUpRight size={19} />
        </Link>
      </div>
    </section>
  );
}