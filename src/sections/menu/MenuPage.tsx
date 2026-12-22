import MenuHero from "./MenuHero";
import MenuCollection from "./MenuCollection";
import MenuCTA from "./MenuCTA";

export default function MenuPage() {
  return (
    <main className="bakery-menu-page">
      <MenuHero />

      <MenuCollection />

      <MenuCTA />
    </main>
  );
}