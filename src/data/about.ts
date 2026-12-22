import { images } from "@/data/images";

/* =========================================
   BRAND STORY
========================================= */

export const brandStory = {
  hero: {
    eyebrow: "THE STORY OF CRUMBS & BERRIES",

    title: {
      first: "Life is sweeter",
      second: "when shared.",
    },

    description:
      "A little bakery with a big love for life's sweetest moments.",

    handwritten:
      "Good moods begin here.",

    image: images.about.hero,

    imageAlt:
      "A warm and inviting artisan bakery interior",
  },

  beginning: {
    eyebrow: "OUR LITTLE BEGINNING",

    title: {
      first: "Good things start",
      second: "with a little sugar.",
    },

    paragraphs: [
      "Crumbs & Berries is built around a simple idea — that something as small as a freshly baked cookie, a slice of cake or a warm croissant can make an ordinary day feel extraordinary.",

      "For us, baking is about more than following a recipe. It's about the joy of creating something with care, the excitement of sharing it and the little moments of happiness that follow.",

      "We bring together comforting flavours, beautiful ingredients and a playful imagination to celebrate the sweeter side of everyday life.",
    ],

    handwritten:
      "It all begins with a little love.",

    image: images.about.beginning,

    imageAlt:
      "Preparing handmade desserts in a bakery kitchen",
  },

  moments: {
    eyebrow: "FOR THE MOMENTS THAT MATTER",

    title: {
      first: "More than",
      second: "just dessert.",
    },

    paragraphs: [
      "The birthday candles. The unexpected surprises. The conversations over coffee. The little victories that deserve a celebration.",

      "We believe sweetness belongs in all of them. Not just on special occasions, but in the everyday moments that make life beautiful.",

      "Because sometimes, happiness really is a slice of cake shared with someone you love.",
    ],

    handwritten:
      "Little bites. Beautiful memories.",

    image: images.about.celebration,

    imageAlt:
      "Loved ones sharing a cake during a celebration",
  },
};

/* =========================================
   BRAND PHILOSOPHY
========================================= */

export interface BakeryValue {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  note: string;
}

export const bakeryValues: BakeryValue[] = [
  {
    id: "good-ingredients",

    number: "01",

    title: "Good ingredients.",

    description:
      "Beautiful baking begins with beautiful ingredients. We celebrate the natural flavours, colours and textures that make every bite special.",

    image: images.about.ingredients,

    alt: "Fresh berries and baking ingredients",

    note: "Goodness comes naturally.",
  },

  {
    id: "made-with-care",

    number: "02",

    title: "Made with care.",

    description:
      "From the first fold of dough to the final swirl of cream, we believe patience and thoughtful craftsmanship make all the difference.",

    image: images.about.handmade,

    alt: "Handmade pastry preparation",

    note: "Love is the secret ingredient.",
  },

  {
    id: "shared-with-joy",

    number: "03",

    title: "Shared with joy.",

    description:
      "The best desserts are the ones that bring people together. A little sweetness can turn everyday moments into memories worth keeping.",

    image: images.about.happiness,

    alt: "Friends enjoying desserts together",

    note: "Happiness tastes better together.",
  },
];

export const sweetOccasions = [
  "Birthdays",
  "Little victories",
  "Coffee dates",
  "Family gatherings",
  "Just because",
];