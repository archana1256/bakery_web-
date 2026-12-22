"use client";

import { useState } from "react";

import type { CakeOccasion } from "@/types/custom-cake";

import CustomCakesHero from "./CustomCakesHero";
import CakeOccasions from "./CakeOccasions";
import CakeBuilder from "./CakeBuilder";
import CakeOrderProcess from "./CakeOrderProcess";
import CustomCakesFAQ from "./CustomCakesFAQ";
import CustomCakesCTA from "./CustomCakesCTA";

export default function CustomCakesPage() {
  const [occasion, setOccasion] =
    useState<CakeOccasion>("Birthday");

  function handleOccasionSelect(
    selectedOccasion: CakeOccasion
  ) {
    setOccasion(selectedOccasion);
  }

  return (
    <main className="custom-cakes-page">
      <CustomCakesHero />

      <CakeOccasions
        onSelect={handleOccasionSelect}
      />

      <CakeBuilder
        occasion={occasion}
        onOccasionChange={setOccasion}
      />

      <CakeOrderProcess />

      <CustomCakesFAQ />

      <CustomCakesCTA />
    </main>
  );
}