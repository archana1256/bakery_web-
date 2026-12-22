import Image from "next/image";
import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import { images } from "@/data/images";

export default function CustomersCTA() {
  return (
    <section className="moments-cta">

      {/* Decorative rings */}

      <div
        className="moments-cta-ring moments-cta-ring-one"
        aria-hidden="true"
      />

      <div
        className="moments-cta-ring moments-cta-ring-two"
        aria-hidden="true"
      />

      {/* Floating ingredients */}

      <div
        className="moments-cta-strawberry"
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
        className="moments-cta-blueberry"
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

      {/* Main content */}

      <div className="moments-cta-content">
        <p className="moments-cta-eyebrow">
          SOMETHING SWEET IS WAITING
        </p>

        <h2>
          Your next sweet
          <br />
          memory <em>starts here.</em>
        </h2>

        <p className="moments-cta-description">
          Bring your favourite people, find
          your favourite dessert and make
          today a little sweeter.
        </p>

        <div className="moments-cta-actions">
          <Link
            href="/menu"
            className="moments-cta-primary"
          >
            Explore our menu

            <ArrowUpRight size={22} />
          </Link>

          <Link
            href="/contact"
            className="moments-cta-secondary"
          >
            Get in touch

            <ArrowUpRight size={20} />
          </Link>
        </div>

        <p className="moments-cta-handwritten">
          See you on the sweeter side!
        </p>
      </div>
    </section>
  );
}