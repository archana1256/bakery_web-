import { images } from "@/data/images";

import type {
  CakeConfiguration,
  CakeOccasionItem,
  CakeFlavourItem,
  CakeOccasion,
  CakeWeight,
  CakeShape,
  CakeFrosting,
  CakePreference,
} from "@/types/custom-cake";

/* =========================================
   HERO CONTENT
========================================= */

export const customCakeHero = {
  eyebrow: "MADE ESPECIALLY FOR YOU",

  title: {
    first: "Your occasion.",
    second: "Your dream cake.",
  },

  description:
    "From little celebrations to life's biggest milestones, let's create something beautifully sweet, wonderfully personal and entirely yours.",

  note: "Made for your sweetest memories.",

  image: images.customCakes.hero,
};

/* =========================================
   OCCASION COLLECTION
========================================= */

export const cakeOccasions: CakeOccasionItem[] = [
  {
    id: "birthday",
    name: "Birthday Cakes",
    occasion: "Birthday",
    description:
      "A little magic, a lot of sweetness and a cake as special as the birthday person.",
    image: images.customCakes.occasions.birthday,
    note: "Make a wish!",
  },
  {
    id: "wedding",
    name: "Wedding Cakes",
    occasion: "Wedding",
    description:
      "Elegant creations designed around your love story and your beautiful beginning.",
    image: images.customCakes.occasions.wedding,
    note: "Sweet beginnings.",
  },
  {
    id: "anniversary",
    name: "Anniversary Cakes",
    occasion: "Anniversary",
    description:
      "Celebrate another chapter together with something made from the heart.",
    image: images.customCakes.occasions.anniversary,
    note: "Love gets sweeter.",
  },
  {
    id: "baby-shower",
    name: "Baby Shower Cakes",
    occasion: "Baby Shower",
    description:
      "Soft colours, lovely little details and sweetness for the newest little arrival.",
    image: images.customCakes.occasions.babyShower,
    note: "Hello, little one.",
  },
  {
    id: "corporate",
    name: "Corporate Cakes",
    occasion: "Corporate",
    description:
      "Thoughtfully designed cakes for team celebrations, launches and milestones.",
    image: images.customCakes.occasions.corporate,
    note: "Success tastes sweet.",
  },
  {
    id: "bento",
    name: "Just Because Cakes",
    occasion: "Just Because",
    description:
      "Because sometimes, you don't need a special reason to make someone's day.",
    image: images.customCakes.occasions.bento,
    note: "Just a little love.",
  },
];

/* =========================================
   CAKE FLAVOURS
========================================= */

export const cakeFlavours: CakeFlavourItem[] = [
  {
    name: "Chocolate",
    image: images.customCakes.builder.chocolate,
    color: "#704331",
    background: "#e6c8b4",
    description:
      "Rich, comforting chocolate with an indulgent finish.",
  },
  {
    name: "Vanilla",
    image: images.customCakes.builder.vanilla,
    color: "#e8d3a4",
    background: "#f3e6c9",
    description:
      "A timeless classic with delicate vanilla sweetness.",
  },
  {
    name: "Strawberry",
    image: images.customCakes.builder.strawberry,
    color: "#db8499",
    background: "#f3d1d8",
    description:
      "Lovely strawberry flavours with a light, fruity finish.",
  },
  {
    name: "Red Velvet",
    image: images.customCakes.builder.redVelvet,
    color: "#a52d43",
    background: "#ebc0c7",
    description:
      "Velvety cocoa notes and a beautifully rich character.",
  },
  {
    name: "Butterscotch",
    image: images.customCakes.builder.butterscotch,
    color: "#c88b45",
    background: "#f1d7af",
    description:
      "Golden caramel sweetness with comforting buttery notes.",
  },
  {
    name: "Blueberry",
    image: images.customCakes.builder.blueberry,
    color: "#8271a7",
    background: "#ded3ed",
    description:
      "A delightful balance of fruity sweetness and berry flavours.",
  },
];

/* =========================================
   AVAILABLE OPTIONS
========================================= */

export const occasionOptions: CakeOccasion[] = [
  "Birthday",
  "Wedding",
  "Anniversary",
  "Baby Shower",
  "Corporate",
  "Just Because",
  "Other",
];

export const weightOptions: CakeWeight[] = [
  "0.5 kg",
  "1 kg",
  "1.5 kg",
  "2 kg",
  "3 kg+",
];

export const shapeOptions: CakeShape[] = [
  "Round",
  "Heart",
  "Square",
  "Tiered",
];

export const frostingOptions: CakeFrosting[] = [
  "Buttercream",
  "Fresh Cream",
  "Chocolate Ganache",
  "Fondant",
];

export const preferenceOptions: CakePreference[] = [
  "Regular",
  "Eggless",
];

/* =========================================
   DEFAULT CONFIGURATION
========================================= */

export const defaultCakeConfiguration: CakeConfiguration = {
  occasion: "Birthday",
  flavour: "Strawberry",
  weight: "1 kg",
  shape: "Round",
  frosting: "Buttercream",
  preference: "Regular",
  message: "",
};

/* =========================================
   CONTACT CONFIGURATION
========================================= */

// Enter the actual bakery WhatsApp number
// with country code, without + or spaces.
//
// Example format: 91XXXXXXXXXX
//
// Leave empty while developing the template.

export const cakeContact = {
  whatsapp: "",
};

/* =========================================
   ORDERING PROCESS
========================================= */

export const cakeOrderSteps = [
  {
    number: "01",
    title: "Dream it.",
    description:
      "Tell us about your occasion, favourite flavours and the cake you've been imagining.",
    note: "Every idea begins somewhere.",
  },
  {
    number: "02",
    title: "Design it.",
    description:
      "Discuss the details, design possibilities, pricing and availability with our bakery team.",
    note: "A little magic happens here.",
  },
  {
    number: "03",
    title: "Celebrate it.",
    description:
      "Once your order is confirmed, get ready to make your special moment a little sweeter.",
    note: "Here's to beautiful memories.",
  },
];

/* =========================================
   FREQUENTLY ASKED QUESTIONS
========================================= */

export const customCakeFAQs = [
  {
    question:
      "How far in advance should I order a custom cake?",
    answer:
      "We recommend contacting us as early as possible. Preparation time depends on the size, complexity and availability of your chosen design. Our team will confirm the required notice period.",
  },
  {
    question:
      "Can I share my own cake design or reference?",
    answer:
      "Absolutely. You can describe your preferred design in the enquiry and share reference photographs with our team during the consultation.",
  },
  {
    question:
      "Can I request an eggless cake?",
    answer:
      "You can select the eggless preference in our cake builder. Please discuss any additional dietary requirements or allergies with our team before confirming your order.",
  },
  {
    question:
      "How much does a custom cake cost?",
    answer:
      "Pricing depends on the weight, flavour, ingredients, design complexity and decorative details. A final quotation will be provided after discussing your requirements.",
  },
  {
    question:
      "Will my cake look exactly like the preview?",
    answer:
      "The preview represents the selected flavour and is intended as inspiration. Your final cake design, colours, shape and decorations will be agreed upon separately.",
  },
  {
    question:
      "Can I arrange delivery for my custom cake?",
    answer:
      "Delivery or collection arrangements depend on your location, requested date and cake design. Please discuss these details when submitting your enquiry.",
  },
  {
    question:
      "Does submitting an enquiry confirm my order?",
    answer:
      "No. An enquiry allows our team to review your requirements. Your order is confirmed only after availability, design, pricing and payment arrangements have been agreed.",
  },
];