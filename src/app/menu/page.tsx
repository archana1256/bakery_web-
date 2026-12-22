import type { Metadata } from "next";

import MenuPage from "@/sections/menu/MenuPage";

export const metadata: Metadata = {
  title: "Our Menu | Crumbs & Berries",
  description:
    "Discover our collection of handcrafted cakes, freshly baked pastries, donuts, cookies and delightful desserts.",
};

export default function Page() {
  return <MenuPage />;
}