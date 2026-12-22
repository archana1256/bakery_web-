import { images } from "@/data/images";

import type {
  EnquiryCategory,
  OpeningHours,
  ContactFAQItem,
  ContactFormValues,
} from "@/types/contact";

/* =========================================
   BUSINESS INFORMATION
========================================= */

export const contactDetails = {
  name: "Crumbs & Berries",
  tagline: "The Good Mood Bakery",

  // Configure with actual client information.

  address: "",
  city: "",
  postalCode: "",
  phone: "",
  email: "archanadasila4@gmail.com",
  whatsapp: "",

  // Actual Google Maps directions URL.
  mapsUrl: "",

  // Google Maps embed URL, if available.
  mapsEmbedUrl: "",

  instagram: "",
  facebook: "",
};

/* =========================================
   CONTACT HERO
========================================= */

export const contactHero = {
  eyebrow: "OUR DOOR IS ALWAYS OPEN",

  heading: {
    first: "Come say hello.",
    second: "Stay for something sweet.",
  },

  description:
    "Whether you're planning a celebration, looking for your favourite dessert or simply stopping by, we'd love to hear from you.",

  note: "Your little corner of happiness.",

  image: images.contact.storefront,
};

/* =========================================
   VISIT OUR BAKERY
========================================= */

export const bakeryVisit = {
  eyebrow: "A LITTLE PLACE WITH A LOT OF LOVE",

  heading: {
    first: "Good days",
    second: "begin here.",
  },

  description:
    "Imagine the comforting smell of freshly baked pastries, the sweetness of a favourite dessert and a little moment just for yourself.",

  secondaryDescription:
    "Come for something delicious, stay for the warmth and leave with a little more happiness.",

  note: "There's always room for something sweet.",

  images: {
    interior: images.contact.interior,
    service: images.contact.service,
    display: images.contact.display,
  },
};

/* =========================================
   OPENING HOURS
========================================= */

// Add the client's actual opening hours here.

export const openingHours: OpeningHours[] = [];

/*
Example structure:

export const openingHours: OpeningHours[] = [
  {
    days: "Monday – Friday",
    hours: "9:00 AM – 8:00 PM",
  },
  {
    days: "Saturday – Sunday",
    hours: "10:00 AM – 9:00 PM",
  },
];
*/

/* =========================================
   ENQUIRY CATEGORIES
========================================= */

export const enquiryCategories: EnquiryCategory[] = [
  "General Enquiry",
  "Product Enquiry",
  "Custom Cake",
  "Bulk Order",
  "Delivery & Collection",
  "Feedback",
  "Other",
];

export const initialContactForm: ContactFormValues = {
  name: "",
  email: "",
  phone: "",
  category: "General Enquiry",
  message: "",
};

/* =========================================
   CONTACT FAQ
========================================= */

export const contactFAQs: ContactFAQItem[] = [
  {
    question: "How can I place an order?",
    answer:
      "Explore our menu and contact our bakery team with your preferred desserts, quantities and required date. Our team will confirm availability and ordering arrangements.",
  },
  {
    question: "Can I order a personalised celebration cake?",
    answer:
      "Yes! Visit our Custom Cakes page to explore flavours, sizes and design preferences. You can prepare a personalised enquiry for our bakery team.",
  },
  {
    question: "Do you accept bulk and corporate orders?",
    answer:
      "You can enquire about bulk orders, gifting and corporate celebrations through our contact form. Availability and pricing will depend on your requirements.",
  },
  {
    question: "Can I request eggless desserts?",
    answer:
      "Please contact our team to discuss eggless options and other dietary preferences. Ingredient availability and preparation requirements will be confirmed before ordering.",
  },
  {
    question: "Do you offer home delivery?",
    answer:
      "Delivery availability depends on your location, selected products and requested date. Please contact our team to discuss delivery or collection arrangements.",
  },
  {
    question: "How can I share feedback?",
    answer:
      "We would love to hear about your experience. Select Feedback in our contact form and tell us what's on your mind.",
  },
];