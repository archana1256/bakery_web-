import Image from "next/image";
import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import { images } from "@/data/images";

export default function ChefsCTA() {
  return (
    <section className="chefs-page-cta">
      {/* Decorative rings */}

      <div
        className="chefs-cta-ring chefs-cta-ring-one"
        aria-hidden="true"
      />

      <div
        className="chefs-cta-ring chefs-cta-ring-two"
        aria-hidden="true"
      />

      {/* Floating ingredients */}

      <div
        className="chefs-cta-berry"
        aria-hidden="true"
      >
        <Image
          src={images.ingredients.strawberry}
          alt=""
          width={250}
          height={250}
          unoptimized
        />
      </div>

      <div
        className="chefs-cta-mint"
        aria-hidden="true"
      >
        <Image
          src={images.ingredients.mint}
          alt=""
          width={180}
          height={180}
          unoptimized
        />
      </div>

      {/* Main content */}

      <div className="chefs-cta-content">
        <p className="chefs-page-eyebrow">
          FROM OUR KITCHEN TO YOUR HEART
        </p>

        <h2>
          Made with love.
          <br />
          <em>Ready to be loved.</em>
        </h2>

        <p className="chefs-cta-description">
          Discover something delicious,
          find your new favourite dessert
          or let us create something special
          for your next celebration.
        </p>

        <div className="chefs-cta-actions">
          <Link
            href="/menu"
            className="chefs-cta-primary"
          >
            Explore our menu

            <ArrowUpRight size={22} />
          </Link>

          <Link
            href="/custom-cakes"
            className="chefs-cta-secondary"
          >
            Custom cakes

            <ArrowUpRight size={22} />
          </Link>
        </div>

        <p className="chefs-cta-note">
          Happiness is freshly baked.
        </p>
      </div>
    </section>
  );
}