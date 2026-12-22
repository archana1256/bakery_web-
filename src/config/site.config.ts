export const siteConfig = {
  name: "Crumbs & Berries",

  shortName: "C&B",

  tagline: "The Good Mood Bakery",

  headline: "Life is better with sugar.",

  description:
    "A little sweetness goes a long way. Discover handcrafted cakes, freshly baked pastries, delicious donuts and desserts made with love.",

  // Replace with the production domain.
  url: "",

  // Replace with actual business details.
  phone: "",
  phoneHref: "",
  whatsapp: "",
  email: "",

  address: {
    street: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
  },

  openingHours: [
    {
      days: "Monday – Friday",
      hours: "9:00 AM – 9:00 PM",
    },
    {
      days: "Saturday – Sunday",
      hours: "9:00 AM – 10:00 PM",
    },
  ],

  social: {
    instagram: "",
    facebook: "",
    pinterest: "",
  },

  maps: {
    directionsUrl: "",
    embedUrl: "",
  },

  currency: "INR",

  locale: "en-IN",

  delivery: {
    enabled: true,
    minimumOrder: 299,
    freeDeliveryAbove: 1499,
  },

  features: {
    cart: true,
    whatsappOrdering: true,
    customCakeEnquiries: true,
    smoothScrolling: true,
    animations: true,
  },
} as const;