import type { Metadata } from "next";

import ContactPage from "@/sections/contact/ContactPage";

export const metadata: Metadata = {
  title: "Contact Us | Crumbs & Berries",

  description:
    "Say hello to Crumbs & Berries. Get in touch for dessert enquiries, custom cakes, celebrations and life's sweetest little moments.",
};

export default function Page() {
  return <ContactPage />;
}