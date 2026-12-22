import type { Metadata } from "next";

import CustomCakesPage from "@/sections/custom-cakes/CustomCakesPage";

export const metadata: Metadata = {
  title: "Custom Cakes | Crumbs & Berries",

  description:
    "Design your dream cake with Crumbs & Berries. Explore personalised cakes for birthdays, weddings, anniversaries and life's sweetest celebrations.",
};

export default function Page() {
  return <CustomCakesPage />;
}