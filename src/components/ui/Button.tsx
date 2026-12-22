import Link from "next/link";

import {
  ArrowUpRight,
} from "lucide-react";

import type {
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

import {
  cn,
} from "@/lib/utils";

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;

  href?: string;

  variant?:
    | "primary"
    | "outline"
    | "cream"
    | "text";

  showArrow?: boolean;
}

export default function Button({
  children,
  href,
  variant = "primary",
  showArrow = true,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  const styles = cn(
    "group inline-flex items-center justify-center gap-3",

    {
      "button-primary":
        variant === "primary",

      "button-outline":
        variant === "outline",

      "min-h-[56px] rounded-full bg-cream px-7 py-4 font-extrabold text-berry transition-colors duration-300 hover:bg-white":
        variant === "cream",

      "font-extrabold text-berry underline underline-offset-8":
        variant === "text",
    },

    className
  );

  const content = (
    <>
      <span>{children}</span>

      {showArrow && (
        <ArrowUpRight
          size={19}
          strokeWidth={2}
          aria-hidden="true"
          className="
            shrink-0
            transition-transform
            duration-300
            group-hover:-translate-y-0.5
            group-hover:translate-x-0.5
          "
        />
      )}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={styles}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={styles}
      {...props}
    >
      {content}
    </button>
  );
}