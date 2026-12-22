import { images } from "@/data/images";

export interface CustomerMoment {
  id: string;
  image: string;
  alt: string;
  caption: string;
  description: string;
  category: string;
  featured: boolean;
  rotation: number;
}

export const customerMoments: CustomerMoment[] = [
  {
    id: "a-bite-of-joy",
    image: images.customers.customerOne,
    alt: "A sweet moment at the bakery",
    caption: "A bite of joy.",
    description:
      "A little moment of sweetness in the middle of an ordinary day.",
    category: "Little joys",
    featured: true,
    rotation: -8,
  },

  {
    id: "better-together",
    image: images.customers.customerTwo,
    alt: "Friends sharing freshly made desserts",
    caption: "Better together.",
    description:
      "Good friends, good conversations and something delicious to share.",
    category: "Sweet company",
    featured: true,
    rotation: 5,
  },

  {
    id: "made-for-memories",
    image: images.customers.customerThree,
    alt: "A couple sharing dessert",
    caption: "Made for memories.",
    description:
      "Because the sweetest moments are the ones we share.",
    category: "Togetherness",
    featured: true,
    rotation: -5,
  },

  {
    id: "little-bites-big-smiles",
    image: images.customers.customerFour,
    alt: "A child enjoying a sweet treat",
    caption: "Little bites. Big smiles.",
    description:
      "Sometimes happiness is as simple as your favourite cupcake.",
    category: "Little joys",
    featured: false,
    rotation: 7,
  },

  {
    id: "celebrate-the-little-things",
    image: images.customers.customerFive,
    alt: "A moment of happiness with something sweet",
    caption: "Life deserves a little celebration.",
    description:
      "Making ordinary days feel a little more extraordinary.",
    category: "Celebrations",
    featured: false,
    rotation: -6,
  },

  {
    id: "sweet-escape",
    image: images.customers.customerSix,
    alt: "A relaxing bakery moment",
    caption: "A little sweet escape.",
    description:
      "Slow down, savour the moment and enjoy something delicious.",
    category: "Everyday happiness",
    featured: false,
    rotation: 4,
  },

  {
    id: "happiness-is-homemade",
    image: images.customers.customerSeven,
    alt: "A joyful bakery experience",
    caption: "Happiness is homemade.",
    description:
      "A little love, a little sweetness and a memory worth keeping.",
    category: "Sweet memories",
    featured: false,
    rotation: -4,
  },
];

export const featuredCustomerMoments =
  customerMoments.filter(
    (moment) => moment.featured
  );