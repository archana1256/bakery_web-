"use client";

import Link from "next/link";

import { usePathname } from "next/navigation";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import { ArrowUpRight } from "lucide-react";

import { navigation } from "@/data/navigation";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export default function MobileMenu({
  open,
  onClose,
}: MobileMenuProps) {
  const pathname = usePathname();

  const reducedMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {open && (
        <motion.nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="bakery-mobile-menu"
          initial={{
            opacity: 0,
            y: reducedMotion ? 0 : -20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            y: reducedMotion ? 0 : -15,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.35,
          }}
        >
          <div className="mobile-menu-links">
            {navigation.map((item, index) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <motion.div
                  key={item.href}
                  initial={{
                    opacity: 0,
                    y: reducedMotion ? 0 : 15,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: reducedMotion
                      ? 0
                      : index * 0.045,
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={
                      active ? "page" : undefined
                    }
                    className={`mobile-menu-link ${
                      active ? "is-active" : ""
                    }`}
                  >
                    <span>{item.label}</span>

                    <ArrowUpRight size={25} />
                  </Link>
                </motion.div>
              );
            })}
          </div>

          <div className="mobile-menu-bottom">
            <p className="handwritten">
              A little sweetness goes a long way.
            </p>

            <Link
              href="/menu"
              onClick={onClose}
              className="button-primary"
            >
              Explore our desserts

              <ArrowUpRight size={18} />
            </Link>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}