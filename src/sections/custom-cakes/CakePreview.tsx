"use client";

import Image from "next/image";

import { useRef } from "react";

import { gsap, useGSAP } from "@/lib/gsap";

import { cakeFlavours } from "@/data/custom-cakes";

import type {
  CakeConfiguration,
} from "@/types/custom-cake";

interface CakePreviewProps {
  configuration: CakeConfiguration;
}

export default function CakePreview({
  configuration,
}: CakePreviewProps) {
  const previewRef = useRef<HTMLDivElement>(null);

  const flavour =
    cakeFlavours.find(
      (item) => item.name === configuration.flavour
    ) ?? cakeFlavours[0];

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            ".cc-preview-cake",
            {
              opacity: 0,
              scale: 0.92,
              y: 18,
            },
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.65,
              ease: "power3.out",
            }
          );
        }
      );

      return () => media.revert();
    },
    {
      scope: previewRef,
      dependencies: [configuration.flavour],
      revertOnUpdate: true,
    }
  );

  return (
    <div
      ref={previewRef}
      className="cc-preview"
    >
      <div
        className="cc-preview-stage"
        style={{
          backgroundColor: flavour.background,
        }}
      >
        <div
          className="cc-preview-ring cc-preview-ring-one"
          aria-hidden="true"
        />

        <div
          className="cc-preview-ring cc-preview-ring-two"
          aria-hidden="true"
        />

        <p className="cc-preview-eyebrow">
          YOUR LITTLE MASTERPIECE
        </p>

        <h3 className="cc-preview-title">
          {flavour.name}
        </h3>

        <div
          key={flavour.name}
          className="cc-preview-cake"
        >
          <Image
            src={flavour.image}
            alt={`${flavour.name} cake inspiration`}
            width={1200}
            height={1200}
            unoptimized
            draggable={false}
          />
        </div>

        <p className="cc-preview-note">
          Made with a little extra love.
        </p>
      </div>

      <div className="cc-preview-description">
        <h4>{flavour.name} Cake</h4>

        <p>{flavour.description}</p>

        <div
          className="cc-preview-tags"
          aria-live="polite"
        >
          <span>{configuration.weight}</span>

          <span>{configuration.shape}</span>

          <span>{configuration.preference}</span>
        </div>

        <p className="cc-preview-disclaimer">
          Flavour inspiration only. Your final cake
          shape, colours and decorations will be
          agreed with our bakery team.
        </p>
      </div>
    </div>
  );
}