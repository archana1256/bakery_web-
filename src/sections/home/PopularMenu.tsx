"use client";

import Image from "next/image";
import Link from "next/link";

import {
  useRef,
  useState,
} from "react";

import type {
  CSSProperties,
  KeyboardEvent,
} from "react";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";

import {
  gsap,
  useGSAP,
} from "@/lib/gsap";

import {
  featuredMenu,
  formatMenuPrice,
} from "@/data/menu";

export default function PopularMenu() {
  const sectionRef =
    useRef<HTMLElement>(null);

  const detailsRef =
    useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] =
    useState(0);

  const total = featuredMenu.length;

  const activeItem =
    featuredMenu[activeIndex];

  function nextDessert() {
    setActiveIndex(
      (previous) => (previous + 1) % total
    );
  }

  function previousDessert() {
    setActiveIndex(
      (previous) =>
        (previous - 1 + total) % total
    );
  }

  function getRelativePosition(index: number) {
    let position =
      (index - activeIndex + total) % total;

    if (position > total / 2) {
      position -= total;
    }

    return position;
  }

  function handleKeyboard(
    event: KeyboardEvent<HTMLElement>
  ) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      nextDessert();
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      previousDessert();
    }
  }

  /* Section entrance animation */

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            ".popular-menu-reveal",
            {
              opacity: 0,
              y: 45,
            },
            {
              opacity: 1,
              y: 0,
              duration: 1.1,
              stagger: 0.15,
              ease: "power3.out",

              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 80%",
                once: true,
              },
            }
          );

          gsap.fromTo(
            ".popular-menu-stage",
            {
              opacity: 0,
              scale: 0.9,
            },
            {
              opacity: 1,
              scale: 1,
              duration: 1.3,
              ease: "power3.out",

              scrollTrigger: {
                trigger: ".popular-menu-stage",
                start: "top 90%",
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

  /* Animate product details on selection */

  useGSAP(
    () => {
      if (!detailsRef.current) return;

      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            detailsRef.current,
            {
              opacity: 0,
              y: 18,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              ease: "power3.out",
            }
          );
        }
      );

      return () => media.revert();
    },
    {
      scope: sectionRef,
      dependencies: [activeIndex],
      revertOnUpdate: true,
    }
  );

  return (
    <section
      ref={sectionRef}
      id="popular-desserts"
      className="popular-menu-section"
      onKeyDown={handleKeyboard}
      aria-label="Popular desserts carousel"
    >
      {/* Decorative background */}

      <div
        className="popular-menu-decoration"
        aria-hidden="true"
      />

      {/* Section heading */}

      <header className="popular-menu-header">
        <p className="popular-menu-eyebrow popular-menu-reveal">
          THE BAKERY FAVOURITES
        </p>

        <h2 className="popular-menu-heading popular-menu-reveal">
          Meet your
          <br />
          <em>new cravings.</em>
        </h2>

        <p className="popular-menu-intro popular-menu-reveal">
          A little something for every sweet tooth.
        </p>
      </header>

      {/* Circular dessert showcase */}

      <div className="popular-menu-stage">

        {/* Curved background lines */}

        <div
          className="popular-menu-orbit popular-menu-orbit-one"
          aria-hidden="true"
        />

        <div
          className="popular-menu-orbit popular-menu-orbit-two"
          aria-hidden="true"
        />

        <div
          className="popular-menu-orbit popular-menu-orbit-three"
          aria-hidden="true"
        />

        {/* Decorative handwritten text */}

        <span
          className="popular-menu-note popular-menu-note-left"
          aria-hidden="true"
        >
          Oh, so sweet!
        </span>

        <span
          className="popular-menu-note popular-menu-note-right"
          aria-hidden="true"
        >
          One more bite?
        </span>

        {/* Dessert images */}

        <div className="popular-menu-items">
          {featuredMenu.map((item, index) => {
            const position =
              getRelativePosition(index);

            const distance =
              Math.abs(position);

            const isActive =
              position === 0;

            const isHidden =
              distance > 2;

            const style = {
              "--dessert-position": position,
              "--dessert-distance": distance,
              "--dessert-color": item.color,
            } as CSSProperties;

            return (
              <button
                key={item.id}
                type="button"
                style={style}
                className={`
                  popular-dessert
                  ${isActive ? "is-active" : ""}
                  ${isHidden ? "is-hidden" : ""}
                `}
                data-position={position}
                onClick={() =>
                  setActiveIndex(index)
                }
                aria-label={`View ${item.name}`}
                aria-pressed={isActive}
                aria-hidden={isHidden}
                tabIndex={isHidden ? -1 : 0}
              >
                <div className="popular-dessert-frame">
                  <div className="popular-dessert-image">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={700}
                      height={700}
                      unoptimized
                      draggable={false}
                    />
                  </div>
                </div>

                {!isActive && !isHidden && (
                  <span className="popular-dessert-label">
                    {item.name}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Navigation arrows */}

        <button
          type="button"
          className="popular-menu-arrow popular-menu-arrow-prev"
          onClick={previousDessert}
          aria-label="Previous dessert"
        >
          <ArrowLeft size={25} />
        </button>

        <button
          type="button"
          className="popular-menu-arrow popular-menu-arrow-next"
          onClick={nextDessert}
          aria-label="Next dessert"
        >
          <ArrowRight size={25} />
        </button>
      </div>

      {/* Selected dessert information */}

      <div
        ref={detailsRef}
        className="popular-menu-details"
        aria-live="polite"
        aria-atomic="true"
      >
        <p className="popular-menu-category">
          {activeItem.category}
        </p>

        <h3 className="popular-menu-product-name">
          {activeItem.name}
        </h3>

        <p className="popular-menu-product-description">
          {activeItem.description}
        </p>

        <p className="popular-menu-price">
          {formatMenuPrice(activeItem.price)}
        </p>
      </div>

      {/* Pagination */}

      <div
        className="popular-menu-pagination"
        aria-label="Select dessert"
      >
        {featuredMenu.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className={`
              popular-menu-dot
              ${index === activeIndex ? "is-active" : ""}
            `}
            onClick={() =>
              setActiveIndex(index)
            }
            aria-label={`Show ${item.name}`}
            aria-pressed={index === activeIndex}
          />
        ))}
      </div>

      {/* Full menu button */}

      <div className="popular-menu-footer">
        <Link
          href="/menu"
          className="popular-menu-cta"
        >
          Explore the full menu

          <ArrowUpRight size={21} />
        </Link>

        <p>
          There&apos;s always room for dessert.
        </p>
      </div>
    </section>
  );
}