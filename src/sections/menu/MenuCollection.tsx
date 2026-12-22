"use client";

import {
  useMemo,
  useRef,
  useState,
} from "react";

import {
  Search,
  X,
} from "lucide-react";

import {
  menuItems,
  menuCategories,
} from "@/data/menu";

import { gsap, useGSAP } from "@/lib/gsap";

import MenuProduct from "./MenuProduct";

type Category = (typeof menuCategories)[number];

export default function MenuCollection() {
  const sectionRef = useRef<HTMLElement>(null);

  const gridRef = useRef<HTMLDivElement>(null);

  const [activeCategory, setActiveCategory] =
    useState<Category>("All");

  const [search, setSearch] = useState("");

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();

    return menuItems.filter((item) => {
      const matchesCategory =
        activeCategory === "All" ||
        item.category === activeCategory;

      const matchesSearch =
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  /* Animate desserts when the category changes */

  useGSAP(
    () => {
      if (!gridRef.current) return;

      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            ".menu-product",
            {
              opacity: 0,
              y: 28,
              scale: 0.97,
            },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.65,
              stagger: 0.055,
              ease: "power3.out",
              clearProps: "transform,opacity",
            }
          );
        }
      );

      return () => media.revert();
    },
    {
      scope: gridRef,
      dependencies: [activeCategory, search],
      revertOnUpdate: true,
    }
  );

  function resetFilters() {
    setActiveCategory("All");
    setSearch("");
  }

  return (
    <section
      ref={sectionRef}
      id="menu-collection"
      className="menu-collection-section"
    >
      {/* Category navigation */}

      <div className="menu-filter-wrapper">
        <div
          className="menu-category-filters"
          role="group"
          aria-label="Filter desserts by category"
        >
          {menuCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() =>
                setActiveCategory(category)
              }
              aria-pressed={
                activeCategory === category
              }
              className={`
                menu-filter-button
                ${
                  activeCategory === category
                    ? "is-active"
                    : ""
                }
              `}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Search field */}

        <div className="menu-search">
          <Search size={19} aria-hidden="true" />

          <input
            type="search"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            placeholder="Find your favourite..."
            aria-label="Search desserts"
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
            >
              <X size={18} />
            </button>
          )}
        </div>
      </div>

      {/* Collection heading */}

      <div className="menu-collection-heading">
        <h2>
          {activeCategory === "All"
            ? "All the good stuff."
            : activeCategory}
        </h2>

        <p aria-live="polite">
          {filteredItems.length} delicious{" "}
          {filteredItems.length === 1
            ? "treat"
            : "treats"}
        </p>
      </div>

      {/* Dessert collection */}

      <div
        ref={gridRef}
        className="menu-product-grid"
      >
        {filteredItems.map((item, index) => (
          <MenuProduct
            key={item.id}
            item={item}
            index={index}
          />
        ))}
      </div>

      {/* Empty search state */}

      {filteredItems.length === 0 && (
        <div className="menu-empty-state">
          <h3>
            Nothing sweet here yet.
          </h3>

          <p>
            Try a different search or explore
            our complete dessert collection.
          </p>

          <button
            type="button"
            onClick={resetFilters}
          >
            Show all desserts
          </button>
        </div>
      )}
    </section>
  );
}