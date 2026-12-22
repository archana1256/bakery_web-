import type { Metadata } from "next";

import ChefsPage from "@/sections/chefs/ChefsPage";

export const metadata: Metadata = {
  title: "Our Chefs | Crumbs & Berries",

  description:
    "Meet the creative minds and discover the craftsmanship behind the cakes, pastries and desserts at Crumbs & Berries.",
};

export default function Page() {
  return <ChefsPage />;
}