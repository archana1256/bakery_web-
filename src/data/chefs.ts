import { images } from "@/data/images";

/* =========================================
   HOMEPAGE CHEF SECTION
========================================= */

export const chefEditorial = {
  eyebrow: "THE HANDS BEHIND THE HAPPINESS",

  heading: {
    first: "Made by hands.",
    second: "Loved by hearts.",
  },

  introduction: "PASSION. PATIENCE. PERFECTION.",

  title: {
    first: "Meet the makers",
    second: "of sweetness.",
  },

  description:
    "Behind every delicate pastry, every beautiful cake and every little bite of happiness is a genuine love for the art of baking.",

  secondaryDescription:
    "From the first whisk to the finishing touch, we believe that the smallest details make the sweetest difference.",

  handwritten: "From our kitchen, with love.",

  imageCaption: "A little love in every layer.",

  closingStatement:
    "Good baking begins with a little love.",

  images: {
    portrait: images.chefs.headChef,
    craftsmanship: images.chefs.cakeDecoration,
    kitchen: images.chefs.kitchen,
  },
};

/* =========================================
   CHEF PROFILES
========================================= */

export interface ChefProfile {
  id: string;
  role: string;
  title: string;
  description: string;
  specialties: string[];
  image: string;
  alt: string;
  handwritten: string;
}

export const chefProfiles: ChefProfile[] = [
  {
    id: "head-pastry-chef",

    role: "Head Pastry Chef",

    title: "The creative heart.",

    description:
      "A love for delicate flavours, beautiful textures and thoughtful presentation. Bringing imagination and craftsmanship together to create desserts worth remembering.",

    specialties: [
      "Celebration Cakes",
      "Signature Desserts",
      "Recipe Development",
    ],

    image: images.chefs.headPastryChef,

    alt: "Head pastry chef portrait",

    handwritten: "Sweetness is an art.",
  },

  {
    id: "pastry-chef",

    role: "Pastry Chef",

    title: "The sweet artist.",

    description:
      "Finding beauty in the smallest details, from delicate layers of cream to carefully placed berries. Turning simple ingredients into little edible works of art.",

    specialties: [
      "Fine Pastries",
      "Cake Decoration",
      "Chocolate Desserts",
    ],

    image: images.chefs.pastryChef,

    alt: "Pastry chef portrait",

    handwritten: "Love in every layer.",
  },

  {
    id: "bakery-chef",

    role: "Artisan Bakery Chef",

    title: "The artisan baker.",

    description:
      "Celebrating the simple pleasure of freshly baked goodness. With patience, care and respect for ingredients, every bake begins with a love for the craft.",

    specialties: [
      "Croissants",
      "Artisan Bakes",
      "Cookies & Pastries",
    ],

    image: images.chefs.bakeryChef,

    alt: "Artisan bakery chef portrait",

    handwritten: "Good things take time.",
  },
];

/* =========================================
   CRAFTSMANSHIP
========================================= */

export const craftsmanship = [
  {
    id: "baking-process",

    title: "From scratch.",

    description:
      "Carefully prepared ingredients, patient hands and the joy of watching simple things become something extraordinary.",

    image: images.chefs.baking,

    alt: "Behind the scenes of the baking process",

    note: "A little patience. A lot of love.",
  },

  {
    id: "cake-decoration",

    title: "The finishing touch.",

    description:
      "A delicate swirl of cream, a handful of berries and thoughtful little details that make every dessert feel special.",

    image: images.chefs.cakeDecoration,

    alt: "Cake decoration and finishing details",

    note: "Every little detail matters.",
  },
];