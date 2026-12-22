const BASE = "https://images.unsplash.com";

function photo(
  id: string,
  width = 1200,
  quality = 85
) {
  return `${BASE}/${id}?auto=format&fit=crop&w=${width}&q=${quality}`;
}

export const images = {
  // =========================================
  // HOMEPAGE HERO
  // =========================================

  hero: {
    cake: "/images/animations/hero/berry-cake.webp",

    donut: "/images/animations/hero/donut.png",

    croissant:
      "/images/animations/hero/croissant.png",

    fallback: photo(
      "photo-1578985545062-69928b1d9587",
      1600
    ),
  },

  // =========================================
  // FLOATING INGREDIENTS
  // =========================================

  ingredients: {
    strawberry:
      "/images/ingredients/strawberry.webp",

    strawberryHalf:
      "/images/ingredients/strawberry-half.webp",

    blueberry:
      "/images/ingredients/blueberry.webp",

    raspberry:
      "/images/ingredients/raspberry.webp",

    blackberry:
      "/images/ingredients/blackberry.webp",

    mint:
      "/images/ingredients/mint.webp",

    chocolate:
      "/images/ingredients/chocolate.png",

    pistachio:
      "/images/ingredients/pistachio.png",
  },

  // =========================================
  // CAKE ASSEMBLY ANIMATION
  // =========================================

  animations: {
    cakeAssembly: {
      spongeBottom:
        "/images/animations/cake/sponge-bottom.png",

      creamBottom:
        "/images/animations/cake/cream-bottom.png",

      berryFilling:
        "/images/animations/cake/berry-filling.png",

      spongeTop:
        "/images/animations/cake/sponge-top.png",

      creamTop:
        "/images/animations/cake/cream-top.png",

      toppings:
        "/images/animations/cake/toppings.png",

      completed:
        "/images/animations/cake/completed.png",
    },
  },

  // =========================================
  // DESSERT UNIVERSE
  // =========================================

  dessertUniverse: {
    berryCake: photo(
      "photo-1565958011703-44f9829ba187",
      1600
    ),

    donuts: photo(
      "photo-1551024506-0bccd828d307",
      1600
    ),

    chocolate: photo(
      "photo-1606313564200-e75d5e30476c",
      1600
    ),

    pastries: photo(
      "photo-1555507036-ab1f4038808a",
      1600
    ),

    cookies: photo(
      "photo-1499636136210-6f4ee915583e",
      1600
    ),
  },

  // =========================================
  // EXPERT CHEFS
  // =========================================

 chefs: {
  headChef: "/images/chefs/head-chef.webp",

  headPastryChef: "/images/chefs/Head-Pastry-Chef.webp",

  pastryChef: "/images/chefs/pastry-chef.webp",

  bakeryChef: "/images/chefs/bakery-chef.webp",

  kitchen: "/images/chefs/bakery-kitchen.webp",

  baking: "/images/chefs/baking-process.webp",

  cakeDecoration: "/images/chefs/cake-decoration.webp",
},

  // =========================================
  // CUSTOMER EXPERIENCE
  // =========================================

  customers: {
  customerOne: "/images/customers/customer-01.webp",

  customerTwo: "/images/customers/customer-02.webp",

  customerThree: "/images/customers/customer-03.webp",

  customerFour: "/images/customers/customer-04.webp",

  customerFive: "/images/customers/customer-05.webp",

  customerSix: "/images/customers/customer-06.webp",

  customerSeven: "/images/customers/customer-07.webp",
},

about: {
  hero: "/images/about/bakery-interior.webp",

  beginning: "/images/about/our-beginning.webp",

  ingredients: "/images/about/fresh-ingredients.webp",

  handmade: "/images/about/handmade-pastries.webp",

  happiness: "/images/about/sharing-happiness.webp",

  celebration: "/images/about/sweet-celebration.webp",
},

customCakes: {
  hero: "/images/custom-cakes/custom-cakes-hero.webp",

  occasions: {
    birthday: "/images/custom-cakes/occasions/birthday-cake.webp",
    wedding: "/images/custom-cakes/occasions/wedding-cake.webp",
    anniversary: "/images/custom-cakes/occasions/anniversary-cake.webp",
    babyShower: "/images/custom-cakes/occasions/baby-shower-cake.webp",
    corporate: "/images/custom-cakes/occasions/corporate-cake.webp",
    bento: "/images/custom-cakes/occasions/bento-cake.webp",
  },

  builder: {
    chocolate: "/images/custom-cakes/builder/chocolate.webp",
    vanilla: "/images/custom-cakes/builder/vanilla.webp",
    strawberry: "/images/custom-cakes/builder/strawberry.webp",
    redVelvet: "/images/custom-cakes/builder/red-velvet.webp",
    butterscotch: "/images/custom-cakes/builder/butterscotch.webp",
    blueberry: "/images/custom-cakes/builder/blueberry.webp",
  },
},

contact: {
  storefront: "/images/contact/bakery-storefront.webp",
  interior: "/images/contact/bakery-interior.webp",
  service: "/images/contact/bakery-service.webp",
  display: "/images/contact/bakery-display.webp",
},

};