import type { Metadata } from "next";

import AboutPage from "@/sections/about/AboutPage";

export const metadata: Metadata = {
  title: "Our Story | Crumbs & Berries",

  description:
    "Discover the story, philosophy and love for baking behind Crumbs & Berries — The Good Mood Bakery.",
};

export default function Page() {
  return <AboutPage />;
}