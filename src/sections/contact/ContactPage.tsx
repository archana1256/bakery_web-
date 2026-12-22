import ContactHero from "./ContactHero";
import ContactInformation from "./ContactInformation";
import ContactForm from "./ContactForm";
import VisitBakery from "./VisitBakery";
import BakeryLocation from "./BakeryLocation";
import ContactFAQ from "./ContactFAQ";
import ContactCTA from "./ContactCTA";

export default function ContactPage() {
  return (
    <main className="bakery-contact-page">
      <ContactHero />

      <ContactInformation />

      <ContactForm />

      <VisitBakery />

      <BakeryLocation />

      <ContactFAQ />

      <ContactCTA />
    </main>
  );
}