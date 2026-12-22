import ChefsHero from "./ChefsHero";
import ChefsTeam from "./ChefsTeam";
import ChefsCraft from "./ChefsCraft";
import ChefsCTA from "./ChefsCTA";

export default function ChefsPage() {
  return (
    <main className="bakery-chefs-page">
      <ChefsHero />

      <ChefsTeam />

      <ChefsCraft />

      <ChefsCTA />
    </main>
  );
}