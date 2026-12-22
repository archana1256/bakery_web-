import Image from "next/image";
import Link from "next/link";

import type { CSSProperties } from "react";

import { ArrowUpRight } from "lucide-react";

import {
  type MenuItem,
  formatMenuPrice,
} from "@/data/menu";

interface MenuProductProps {
  item: MenuItem;
  index: number;
}

const shapes = [
  "arch",
  "circle",
  "inverted",
  "organic",
];

export default function MenuProduct({
  item,
  index,
}: MenuProductProps) {
  const shape = shapes[index % shapes.length];

  const style = {
    "--menu-product-color": item.color,
  } as CSSProperties;

  return (
    <article
      className={`
        menu-product
        menu-product-${shape}
      `}
      style={style}
    >
      {/* Dessert photograph */}

      <div className="menu-product-visual">
        <div className="menu-product-image">
          <Image
            src={item.image}
            alt={item.name}
            width={800}
            height={800}
            unoptimized
            draggable={false}
          />
        </div>

        <Link
          href="/contact"
          className="menu-product-action"
          aria-label={`Enquire about ${item.name}`}
        >
          <ArrowUpRight size={25} />
        </Link>
      </div>

      {/* Dessert details */}

      <div className="menu-product-content">
        <p className="menu-product-category">
          {item.category}
        </p>

        <div className="menu-product-title-row">
          <h3>{item.name}</h3>

          <span className="menu-product-price">
            {formatMenuPrice(item.price)}
          </span>
        </div>

        <p className="menu-product-description">
          {item.description}
        </p>
      </div>
    </article>
  );
}