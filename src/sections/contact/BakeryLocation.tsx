import Image from "next/image";

import {
  MapPin,
  ArrowUpRight,
} from "lucide-react";

import { images } from "@/data/images";

import { contactDetails } from "@/data/contact";

export default function BakeryLocation() {
  const address = [
    contactDetails.address,
    contactDetails.city,
    contactDetails.postalCode,
  ]
    .filter(Boolean)
    .join(", ");

  const directionsUrl =
    contactDetails.mapsUrl ||
    (address
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
      : "");

  return (
    <section
      className="bc-location-section"
      id="bakery-location"
    >
      <div className="bc-location-layout">
        <div className="bc-location-content">
          <p className="bc-eyebrow">
            FIND YOUR LITTLE CORNER OF HAPPINESS
          </p>

          <h2 className="bc-section-heading">
            Somewhere

            <em>sweet awaits.</em>
          </h2>

          <div className="bc-location-address">
            <MapPin
              size={32}
              strokeWidth={1.5}
            />

            <div>
              <h3>Crumbs & Berries</h3>

              <p>
                {address ||
                  "Contact our team for bakery location and visiting details."}
              </p>
            </div>
          </div>

          {directionsUrl ? (
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bc-button"
            >
              Get directions

              <ArrowUpRight size={22} />
            </a>
          ) : (
            <a
              href="#contact-enquiry"
              className="bc-button"
            >
              Ask about our location

              <ArrowUpRight size={22} />
            </a>
          )}

          <p className="bc-handwritten">
            Follow the smell of something sweet.
          </p>
        </div>

        <div className="bc-location-map">
          {contactDetails.mapsEmbedUrl ? (
            <iframe
              src={contactDetails.mapsEmbedUrl}
              title="Crumbs and Berries bakery location"
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : (
            <div className="bc-location-art">
              <div
                className="bc-location-ring bc-location-ring-one"
                aria-hidden="true"
              />

              <div
                className="bc-location-ring bc-location-ring-two"
                aria-hidden="true"
              />

              <Image
                src={images.ingredients.strawberry}
                alt=""
                width={300}
                height={300}
                className="bc-location-strawberry"
                unoptimized
              />

              <Image
                src={images.ingredients.mint}
                alt=""
                width={200}
                height={200}
                className="bc-location-mint"
                unoptimized
              />

              <MapPin
                size={65}
                strokeWidth={1}
              />

              <span className="bc-location-brand">
                crumbs &

                <em>berries.</em>
              </span>

              <p>THE GOOD MOOD BAKERY</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}