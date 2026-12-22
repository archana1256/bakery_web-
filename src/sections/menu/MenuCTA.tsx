import Image from "next/image";
import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

export default function MenuCTA() {
  return (
    <section className="menu-custom-section">
      <div
        className="menu-custom-decoration"
        aria-hidden="true"
      />

      <div className="menu-custom-content">
        <p className="menu-custom-eyebrow">
          MADE FOR YOUR MOMENTS
        </p>

        <h2>
          Something worth
          <br />
          <em>celebrating?</em>
        </h2>

        <p className="menu-custom-description">
          Birthdays, anniversaries or simply
          because. Make your favourite moments
          even sweeter with a cake made
          especially for you.
        </p>

        <Link
          href="/custom-cakes"
          className="menu-custom-button"
        >
          Explore custom cakes

          <ArrowUpRight size={22} />
        </Link>

        <p className="menu-custom-handwritten">
          Every celebration deserves a little sugar.
        </p>
      </div>

      <div className="menu-custom-visual">
        <div className="menu-custom-image">
          <Image
            src="/images/menu/berry-bliss-cake.webp"
            alt="Strawberry celebration cake"
            width={900}
            height={900}
            unoptimized
          />
        </div>

        <div
          className="menu-custom-stamp"
          aria-hidden="true"
        >
          <span>MADE</span>
          <em>with love</em>
          <span>JUST FOR YOU</span>
        </div>
      </div>
    </section>
  );
}