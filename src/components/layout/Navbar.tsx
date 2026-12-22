"use client";

import Link from "next/link";

import { usePathname } from "next/navigation";

import {
  useEffect,
  useState,
} from "react";

import {
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";

import { navigation } from "@/data/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);

  const [menuOpen, setMenuOpen] = useState(false);

  // Compact navbar while scrolling

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 60);
    }

    handleScroll();

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  // Close mobile menu with Escape

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, []);

  function isActive(href: string) {
    if (href === "/") {
      return pathname === "/";
    }

    return (
      pathname === href ||
      pathname.startsWith(`${href}/`)
    );
  }

  return (
    <header
      className={`crumbs-navbar ${
        scrolled ? "crumbs-navbar-scrolled" : ""
      }`}
    >
      <div className="crumbs-navbar-inner">

        {/* Brand Logo */}

        <Link
          href="/"
          className="crumbs-navbar-logo"
          aria-label="Crumbs and Berries Home"
          onClick={() => setMenuOpen(false)}
        >
          <span>crumbs</span>

          <span>&amp; berries.</span>
        </Link>

        {/* Desktop Navigation */}

        <nav
          className="crumbs-desktop-navigation"
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={
                isActive(item.href)
                  ? "page"
                  : undefined
              }
              className={`crumbs-nav-link ${
                isActive(item.href)
                  ? "crumbs-nav-active"
                  : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}

        <div className="crumbs-navbar-actions">

        

          <Link
            href="/menu"
            className="crumbs-order-button"
          >
            <span>Order Now</span>

            <ArrowUpRight
              size={19}
              strokeWidth={1.8}
            />
          </Link>

          {/* Mobile Menu Toggle */}

          <button
            type="button"
            className="crumbs-mobile-toggle"
            aria-label={
              menuOpen
                ? "Close navigation"
                : "Open navigation"
            }
            aria-expanded={menuOpen}
            aria-controls="crumbs-mobile-menu"
            onClick={() =>
              setMenuOpen((previous) => !previous)
            }
          >
            {menuOpen ? (
              <X size={25} />
            ) : (
              <Menu size={25} />
            )}
          </button>

        </div>
      </div>

      {/* Mobile Navigation */}

      {menuOpen && (
        <nav
          id="crumbs-mobile-menu"
          className="crumbs-mobile-navigation"
          aria-label="Mobile navigation"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={
                isActive(item.href)
                  ? "page"
                  : undefined
              }
              className={`crumbs-mobile-link ${
                isActive(item.href)
                  ? "crumbs-mobile-active"
                  : ""
              }`}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}

              <ArrowUpRight size={20} />
            </Link>
          ))}

          <Link
            href="/menu"
            className="crumbs-order-button"
            onClick={() => setMenuOpen(false)}
          >
            Order Now

            <ArrowUpRight size={19} />
          </Link>
        </nav>
      )}
    </header>
  );
}