import Image from "next/image";

const ingredients = [
  {
    id: "strawberry-one",
    src: "/images/ingredients/strawberry.webp",
    className: "ingredient-strawberry-one",
  },
  {
    id: "strawberry-two",
    src: "/images/ingredients/strawberry-half.webp",
    className: "ingredient-strawberry-two",
  },
  {
    id: "blueberry-one",
    src: "/images/ingredients/blueberry.webp",
    className: "ingredient-blueberry-one",
  },
  {
    id: "blueberry-two",
    src: "/images/ingredients/blueberry.webp",
    className: "ingredient-blueberry-two",
  },
  {
    id: "raspberry-one",
    src: "/images/ingredients/raspberry.webp",
    className: "ingredient-raspberry-one",
  },
  {
    id: "blackberry-one",
    src: "/images/ingredients/blackberry.webp",
    className: "ingredient-blackberry-one",
  },
  {
    id: "mint-one",
    src: "/images/ingredients/mint.webp",
    className: "ingredient-mint-one",
  },
  {
    id: "mint-two",
    src: "/images/ingredients/mint.webp",
    className: "ingredient-mint-two",
  },
];

export default function HeroIngredients() {
  return (
    <div
      className="hero-ingredients"
      aria-hidden="true"
    >
      {ingredients.map((ingredient) => (
        <div
          key={ingredient.id}
          className={`hero-ingredient ${ingredient.className}`}
          data-hero-ingredient
        >
          <div className="hero-ingredient-float">
            <Image
              src={ingredient.src}
              alt=""
              width={300}
              height={300}
              unoptimized
              priority
              draggable={false}
              className="hero-ingredient-image"
            />
          </div>
        </div>
      ))}
    </div>
  );
}