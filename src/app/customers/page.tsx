import type { Metadata } from "next";

import CustomersPage from "@/sections/customers/CustomersPage";

export const metadata: Metadata = {
  title: "Sweet Moments | Crumbs & Berries",

  description:
    "Celebrate life's little sweet moments with Crumbs & Berries. Discover the joy of sharing handcrafted desserts and making delicious memories.",
};

export default function Page() {
  return <CustomersPage />;
}