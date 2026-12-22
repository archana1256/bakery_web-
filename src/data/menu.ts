export type MenuCategory =
  | "Cakes"
  | "Donuts"
  | "Pastries"
  | "Cookies & Brownies"
  | "Desserts";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  image: string;
  price: number;
  featured: boolean;
  color: string;
}

export const menuItems: MenuItem[] = [
  {
    id: "berry-bliss-cake",
    name: "Berry Bliss Cake",
    category: "Cakes",
    description:
      "Delicate vanilla sponge layered with silky cream and juicy strawberries.",
    image: "/images/menu/berry-bliss-cake.webp",
    price: 799,
    featured: true,
    color: "#efc3ce",
  },
  {
    id: "chocolate-fudge-cake",
    name: "Chocolate Fudge Cake",
    category: "Cakes",
    description:
      "Rich chocolate sponge wrapped in indulgent, velvety chocolate ganache.",
    image: "/images/menu/chocolate-fudge-cake.webp",
    price: 899,
    featured: true,
    color: "#d9b4a4",
  },
  {
    id: "strawberry-donut",
    name: "Strawberry Donut",
    category: "Donuts",
    description:
      "A soft and fluffy donut topped with a delightful strawberry glaze.",
    image: "/images/menu/strawberry-donut.webp",
    price: 129,
    featured: true,
    color: "#f3b9cc",
  },
  {
    id: "butter-croissant",
    name: "Butter Croissant",
    category: "Pastries",
    description:
      "Golden, flaky layers with a delicate buttery centre.",
    image: "/images/menu/butter-croissant.webp",
    price: 159,
    featured: true,
    color: "#efd2a5",
  },
  {
    id: "chocolate-brownie",
    name: "Chocolate Brownie",
    category: "Cookies & Brownies",
    description:
      "Deep chocolate flavour with a wonderfully soft and fudgy centre.",
    image: "/images/menu/chocolate-brownie.webp",
    price: 149,
    featured: true,
    color: "#d6b1a2",
  },
  {
    id: "chocolate-chip-cookie",
    name: "Chocolate Chip Cookie",
    category: "Cookies & Brownies",
    description:
      "Golden edges, a soft centre and generous chunks of chocolate.",
    image: "/images/menu/chocolate-chip-cookie.webp",
    price: 99,
    featured: true,
    color: "#e9c6a1",
  },
  {
    id: "blueberry-cheesecake",
    name: "Blueberry Cheesecake",
    category: "Cakes",
    description:
      "Creamy cheesecake finished with a vibrant blueberry topping.",
    image: "/images/menu/blueberry-cheesecake.webp",
    price: 249,
    featured: false,
    color: "#d5c4e4",
  },
  {
    id: "red-velvet-cupcake",
    name: "Red Velvet Cupcake",
    category: "Cakes",
    description:
      "Classic red velvet sponge with smooth cream cheese frosting.",
    image: "/images/menu/red-velvet-cupcake.webp",
    price: 149,
    featured: false,
    color: "#e9aab6",
  },
  {
    id: "french-macarons",
    name: "French Macarons",
    category: "Desserts",
    description:
      "Delicate almond shells filled with beautifully balanced flavours.",
    image: "/images/menu/french-macarons.webp",
    price: 299,
    featured: false,
    color: "#e5c7d6",
  },
  {
    id: "cinnamon-roll",
    name: "Cinnamon Roll",
    category: "Pastries",
    description:
      "A soft cinnamon swirl finished with a delicate vanilla glaze.",
    image: "/images/menu/cinnamon-roll.webp",
    price: 179,
    featured: false,
    color: "#e9c7a3",
  },
  {
    id: "chocolate-eclair",
    name: "Chocolate Éclair",
    category: "Pastries",
    description:
      "Light choux pastry filled with cream and glossy chocolate.",
    image: "/images/menu/chocolate-eclair.webp",
    price: 199,
    featured: false,
    color: "#d8b3a2",
  },
  {
    id: "berry-tart",
    name: "Mixed Berry Tart",
    category: "Desserts",
    description:
      "A golden pastry shell filled with cream and colourful berries.",
    image: "/images/menu/berry-tart.webp",
    price: 249,
    featured: false,
    color: "#efbec8",
  },
  {
    id: "tiramisu",
    name: "Classic Tiramisu",
    category: "Desserts",
    description:
      "Delicate coffee-soaked layers with mascarpone cream and cocoa.",
    image: "/images/menu/tiramisu.webp",
    price: 299,
    featured: false,
    color: "#dcc0aa",
  },
];

export const featuredMenu = menuItems.filter(
  (item) => item.featured
);

export const menuCategories = [
  "All",
  "Cakes",
  "Donuts",
  "Pastries",
  "Cookies & Brownies",
  "Desserts",
] as const;

export function formatMenuPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}