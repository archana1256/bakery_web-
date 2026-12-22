import type { Metadata } from "next";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import {
  Fraunces,
  Anton,
  Bricolage_Grotesque,
  Caveat,
  Manrope,
} from "next/font/google";

import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";

import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const anton = Anton({
  subsets: ["latin"],
  variable: "--font-anton",
  weight: "400",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Crumbs & Berries — The Good Mood Bakery",
    template: "%s | Crumbs & Berries",
  },

  description:
    "Handcrafted cakes, delicious donuts, fresh pastries and little moments of happiness. Discover the sweeter side of life at Crumbs & Berries.",

  keywords: [
    "Bakery",
    "Cakes",
    "Donuts",
    "Desserts",
    "Pastries",
    "Custom Cakes",
    "Cookies",
    "Crumbs and Berries",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`
        ${fraunces.variable}
        ${anton.variable}
        ${bricolage.variable}
        ${caveat.variable}
        ${manrope.variable}
      `}
    >
     <body>
  <Navbar />

  <SmoothScrollProvider>
    {children}

    <Footer />
  </SmoothScrollProvider>
</body>
    </html>
  );
}