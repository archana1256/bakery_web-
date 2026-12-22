"use client";

import {
  useState,
  useRef,
} from "react";

import { RotateCcw } from "lucide-react";

import { gsap, useGSAP } from "@/lib/gsap";

import {
  defaultCakeConfiguration,
} from "@/data/custom-cakes";

import type {
  CakeConfiguration,
  CakeOccasion,
} from "@/types/custom-cake";

import CakePreview from "./CakePreview";
import CakeOptions from "./CakeOptions";
import CakeEnquiryForm from "./CakeEnquiryForm";

interface CakeBuilderProps {
  occasion: CakeOccasion;

  onOccasionChange: (
    occasion: CakeOccasion
  ) => void;
}

export default function CakeBuilder({
  occasion,
  onOccasionChange,
}: CakeBuilderProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const [options, setOptions] =
    useState<CakeConfiguration>(
      defaultCakeConfiguration
    );

  const configuration: CakeConfiguration = {
    ...options,
    occasion,
  };

  function handleConfigurationChange(
    updatedConfiguration: CakeConfiguration
  ) {
    setOptions(updatedConfiguration);

    onOccasionChange(
      updatedConfiguration.occasion
    );
  }

  function resetConfiguration() {
    setOptions(defaultCakeConfiguration);

    onOccasionChange(
      defaultCakeConfiguration.occasion
    );
  }

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            ".cc-builder-header",
            {
              opacity: 0,
              y: 40,
            },
            {
              opacity: 1,
              y: 0,
              duration: 1.1,
              ease: "power3.out",

              scrollTrigger: {
                trigger: ".cc-builder-header",
                start: "top 85%",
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
      id="cake-builder"
      className="cc-builder-section"
    >
      <header className="cc-section-header cc-builder-header">
        <p className="cc-eyebrow">
          YOUR IMAGINATION, OUR LITTLE MAGIC
        </p>

        <h2 className="cc-section-heading">
          Build your

          <em>dream cake.</em>
        </h2>

        <p>
          Pick your favourites, add a little
          personality and let us take care of
          the sweetness.
        </p>
      </header>

      <div className="cc-builder-container">
        <div className="cc-builder-toolbar">
          <span>
            THE CUSTOM CAKE STUDIO
          </span>

          <button
            type="button"
            onClick={resetConfiguration}
            className="cc-reset-button"
          >
            <RotateCcw size={16} />

            Reset selections
          </button>
        </div>

        <div className="cc-builder-layout">
          <CakePreview
            configuration={configuration}
          />

          <CakeOptions
            configuration={configuration}
            onChange={handleConfigurationChange}
          />
        </div>

        <CakeEnquiryForm
  configuration={configuration}
/>
      </div>
    </section>
  );
}