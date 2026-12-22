"use client";

import { useRef, useId } from "react";
import Link from "next/link";

import {
  ArrowUpRight,
  ArrowUp,
  Heart,
} from "lucide-react";

import { gsap, useGSAP } from "@/lib/gsap";

import {
  footerNavigation,
  footerContent,
} from "@/data/footer";

import { contactDetails } from "@/data/contact";

interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

function FooterLinkGroup({
  title,
  links,
}: {
  title: string;
  links: FooterLink[];
}) {
  return (
    <div className="bakery-footer-link-group">
      <h3>{title}</h3>

      <ul>
        {links.map((link) => (
          <li key={link.label}>
            {link.external ? (
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{link.label}</span>

                <ArrowUpRight
                  size={17}
                  strokeWidth={1.5}
                />
              </a>
            ) : (
              <Link href={link.href}>
                <span>{link.label}</span>

                <ArrowUpRight
                  size={17}
                  strokeWidth={1.5}
                />
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function FooterStamp() {
  const pathId = useId();

  return (
    <div
      className="bakery-footer-stamp"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 180 180"
        className="bakery-footer-stamp-svg"
      >
        <defs>
          <path
            id={pathId}
            d="
              M 90,90
              m -65,0
              a 65,65 0 1,1 130,0
              a 65,65 0 1,1 -130,0
            "
          />
        </defs>

        <circle
          cx="90"
          cy="90"
          r="87"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        />

        <circle
          cx="90"
          cy="90"
          r="48"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeDasharray="2 4"
        />

        <text
          fill="currentColor"
          fontSize="11"
          letterSpacing="3"
          fontWeight="600"
        >
          <textPath
            href={`#${pathId}`}
            textLength="405"
          >
            BAKED WITH LOVE • SERVED WITH JOY •
          </textPath>
        </text>
      </svg>

      <Heart
        className="bakery-footer-stamp-heart"
        strokeWidth={1.2}
      />
    </div>
  );
}

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  const email = contactDetails.email.trim();

  const whatsapp = contactDetails.whatsapp.replace(
    /\D/g,
    ""
  );

  const socialLinks: FooterLink[] = [
    {
      label: "Email us",
      href: email
        ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
            email
          )}`
        : "/contact",
      external: Boolean(email),
    },
  ];

  if (contactDetails.instagram.trim()) {
    socialLinks.push({
      label: "Instagram",
      href: contactDetails.instagram,
      external: true,
    });
  }

  if (whatsapp) {
    socialLinks.push({
      label: "WhatsApp",
      href: `https://wa.me/${whatsapp}`,
      external: true,
    });
  }

  if (contactDetails.facebook.trim()) {
    socialLinks.push({
      label: "Facebook",
      href: contactDetails.facebook,
      external: true,
    });
  }

  if (socialLinks.length === 1) {
    socialLinks.push({
      label: "Get in touch",
      href: "/contact",
    });
  }

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
         
          gsap.from(
            ".bakery-footer-link-group",
            {
              y: 25,
              opacity: 0,
              duration: 0.8,
              stagger: 0.12,
              ease: "power2.out",

              scrollTrigger: {
                trigger: ".bakery-footer-navigation",
                start: "top 92%",
                once: true,
              },
            }
          );

         

          gsap.to(
            ".bakery-footer-stamp-svg",
            {
              rotation: 360,
              duration: 35,
              repeat: -1,
              ease: "none",
            }
          );
        }
      );

      return () => media.revert();
    },
    {
      scope: footerRef,
    }
  );

  function scrollToTop() {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  }

  return (
    <footer
      ref={footerRef}
      className="bakery-footer"
    >
      <div className="bakery-footer-container">

        {/* Editorial introduction */}

        <div className="bakery-footer-top">
          <div className="bakery-footer-intro">

            <h2>
              <span className="bakery-footer-reveal">
                {footerContent.heading.first}
              </span>

              <em className="bakery-footer-reveal">
                {footerContent.heading.second}
              </em>
            </h2>

            <p className="bakery-footer-handwritten bakery-footer-reveal">
              {footerContent.handwritten}
            </p>

          </div>

          <div className="bakery-footer-reveal">
            <FooterStamp />
          </div>
        </div>

        {/* Navigation */}

        <nav
          className="bakery-footer-navigation"
          aria-label="Footer navigation"
        >
          <FooterLinkGroup
            title="Explore"
            links={footerNavigation.explore}
          />

          <FooterLinkGroup
            title="Sweet things"
            links={footerNavigation.sweetThings}
          />

          <FooterLinkGroup
            title="Say hello"
            links={socialLinks}
          />

          <div className="bakery-footer-link-group bakery-footer-back-top">

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
            >
              <ArrowUp
                size={25}
                strokeWidth={1.4}
              />
            </button>

            <span>Back to top</span>

          </div>
        </nav>

        {/* Oversized brand typography */}

       

        {/* Bottom bar */}

        <div className="bakery-footer-bottom">
          <p>
            {footerContent.tagline}
          </p>

          <p>
            {footerContent.closing}

            <Heart
              size={17}
              strokeWidth={1.5}
            />
          </p>
        </div>

      </div>
    </footer>
  );
}