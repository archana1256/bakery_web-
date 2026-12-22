"use client";

import {
  useRef,
  type ElementType,
} from "react";

import {
  gsap,
  SplitText,
  useGSAP,
} from "@/lib/gsap";

import {
  cn,
} from "@/lib/utils";

import useReducedMotion from
  "@/hooks/useReducedMotion";

interface AnimatedTextProps {
  text: string;

  as?: ElementType;

  className?: string;

  type?: "chars" | "words" | "lines";

  delay?: number;

  duration?: number;

  stagger?: number;

  scrollTrigger?: boolean;
}

export default function AnimatedText({
  text,
  as: Tag = "div",
  className,
  type = "words",
  delay = 0,
  duration = 1,
  stagger = 0.06,
  scrollTrigger = true,
}: AnimatedTextProps) {
  const container =
    useRef<HTMLElement>(null);

  const reducedMotion =
    useReducedMotion();

  useGSAP(
    () => {
      const element = container.current;

      if (!element || reducedMotion) {
        return;
      }

      const split = SplitText.create(
        element,
        {
          type,
          mask: type,
          aria: "auto",
        }
      );

      const targets =
        type === "chars"
          ? split.chars
          : type === "lines"
            ? split.lines
            : split.words;

      gsap.fromTo(
        targets,

        {
          yPercent: 110,
          opacity: 0,
        },

        {
          yPercent: 0,
          opacity: 1,

          duration,
          delay,
          stagger,

          ease: "power4.out",

          ...(scrollTrigger
            ? {
                scrollTrigger: {
                  trigger: element,
                  start: "top 88%",
                  once: true,
                },
              }
            : {}),
        }
      );

      return () => {
        split.revert();
      };
    },

    {
      scope: container,

      dependencies: [
        text,
        type,
        delay,
        duration,
        stagger,
        scrollTrigger,
        reducedMotion,
      ],

      revertOnUpdate: true,
    }
  );

  return (
    <Tag
      ref={container}
      className={cn(className)}
    >
      {text}
    </Tag>
  );
}