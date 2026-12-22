"use client";

import Image from "next/image";

import { useState } from "react";

import { images } from "@/data/images";

const ingredients = [
  {
    id: "strawberry-one",
    src: images.ingredients.strawberry,
    className: "ingredient-strawberry-one",
  },
  {
    id: "strawberry-two",
    src: images.ingredients.strawberry,
    className: "ingredient-strawberry-two",
  },
  {
    id: "blueberry-one",
    src: images.ingredients.blueberry,
    className: "ingredient-blueberry-one",
  },
  {
    id: "blueberry-two",
    src: images.ingredients.blueberry,
    className: "ingredient-blueberry-two",
  },
  {
    id: "raspberry-one",
    src: images.ingredients.raspberry,
    className: "ingredient-raspberry-one",
  },
  {
    id: "blackberry-one",
    src: images.ingredients.blackberry,
    className: "ingredient-blackberry-one",
  },
  {
    id: "mint-one",
    src: images.ingredients.mint,
    className: "ingredient-mint-one",
  },
];

function Ingredient({
  ingredient,
}: {
  ingredient: (typeof ingredients)[number];
}) {
  const [failed, setFailed] =
    useState(false);

  if (failed) return null;

  return (
    <div
      data-hero-ingredient
      className={`hero-ingredient ${ingredient.className}`}
    >
      <Image
        src={ingredient.src}
        alt=""
        width={300}
        height={300}
        onError={() => setFailed(true)}
        className="ingredient-image"
        loading="eager"
      />
    </div>
  );
}

export default function FloatingIngredients() {
  return (
    <div
      className="hero-ingredients"
      aria-hidden="true"
    >
      {ingredients.map((ingredient) => (
        <Ingredient
          key={ingredient.id}
          ingredient={ingredient}
        />
      ))}
    </div>
  );
}