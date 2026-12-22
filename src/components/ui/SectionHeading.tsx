import {
  cn,
} from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;

  title: string;

  accent?: string;

  description?: string;

  align?: "left" | "center" | "right";

  variant?: "display" | "bold" | "condensed";

  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = "left",
  variant = "display",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",

        {
          "items-start text-left":
            align === "left",

          "items-center text-center":
            align === "center",

          "items-end text-right":
            align === "right",
        },

        className
      )}
    >
      {eyebrow && (
        <p className="eyebrow">
          {eyebrow}
        </p>
      )}

      <h2
        className={cn(
          {
            "section-heading":
              variant === "display",

            "bold-heading":
              variant === "bold",

            "condensed-heading":
              variant === "condensed",
          }
        )}
      >
        <span className="block">
          {title}
        </span>

        {accent && (
          <span
            className="
              block
              font-display
              font-extrabold
              italic
              normal-case
            "
          >
            {accent}
          </span>
        )}
      </h2>

      {description && (
        <p
          className="
            body-large
            max-w-[580px]
            opacity-80
          "
        >
          {description}
        </p>
      )}
    </div>
  );
}