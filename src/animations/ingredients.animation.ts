"use client";

import { gsap } from "@/lib/gsap";

export function animateIngredients(
  container: HTMLElement
) {
  const ingredients =
    container.querySelectorAll(
      ".ingredient-image"
    );

  ingredients.forEach((ingredient, index) => {
    gsap.to(ingredient, {
      y: index % 2 === 0 ? -18 : 18,

      rotation:
        index % 2 === 0 ? 9 : -9,

      duration: 2.8 + index * 0.25,

      delay: index * 0.15,

      repeat: -1,

      yoyo: true,

      ease: "sine.inOut",
    });
  });
}