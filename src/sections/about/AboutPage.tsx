import AboutHero from "./AboutHero";
import OurBeginning from "./OurBeginning";
import OurPhilosophy from "./OurPhilosophy";
import SweetMoments from "./SweetMoments";
import AboutCTA from "./AboutCTA";

export default function AboutPage() {
  return (
    <main className="bakery-about-page">
      <AboutHero />

      <OurBeginning />

      <OurPhilosophy />

      <SweetMoments />

      <AboutCTA />
    </main>
  );
}