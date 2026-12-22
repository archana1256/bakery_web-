import CustomersHero from "./CustomersHero";
import CustomersGallery from "./CustomersGallery";
import CustomersCTA from "./CustomersCTA";

export default function CustomersPage() {
  return (
    <main className="sweet-moments-page">
      <CustomersHero />

      <CustomersGallery />

      <CustomersCTA />
    </main>
  );
}