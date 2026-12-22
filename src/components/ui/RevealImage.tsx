"use client";

import Image from "next/image";

import {
  useRef,
} from "react";

import {
  gsap,
  useGSAP,
} from "@/lib/gsap";

import {
  cn,
} from "@/lib/utils";

import useReducedMotion from
  "@/hooks/useReducedMotion";

interface RevealImageProps {
  src: string;

  alt: string;

  className?: string;

  imageClassName?: string;

  direction?:
    | "up"
    | "down"
    | "left"
    | "right";

  delay?: number;

  priority?: boolean;

  sizes?: string;
}

const clipPaths = {
  up: "inset(100% 0% 0% 0%)",
  down: "inset(0% 0% 100% 0%)",
  left: "inset(0% 100% 0% 0%)",
  right: "inset(0% 0% 0% 100%)",
};

export default function RevealImage({
  src,
  alt,
  className,
  imageClassName,
  direction = "up",
  delay = 0,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: RevealImageProps) {
  const container =
    useRef<HTMLDivElement>(null);

  const imageWrapper =
    useRef<HTMLDivElement>(null);

  const reducedMotion =
    useReducedMotion();

  useGSAP(
    () => {
      if (
        !container.current ||
        !imageWrapper.current ||
        reducedMotion
      ) {
        return;
      }

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: container.current,
          start: "top 85%",
          once: true,
        },
      });

      timeline.fromTo(
        container.current,

        {
          clipPath: clipPaths[direction],
        },

        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.2,
          delay,
          ease: "power4.inOut",
        }
      );

      timeline.fromTo(
        imageWrapper.current,

        {
          scale: 1.18,
        },

        {
          scale: 1,
          duration: 1.6,
          ease: "power3.out",
        },

        delay
      );
    },

    {
      scope: container,

      dependencies: [
        src,
        direction,
        delay,
        reducedMotion,
      ],

      revertOnUpdate: true,
    }
  );

  return (
    <div
      ref={container}
      className={cn(
        "relative isolate overflow-hidden",
        className
      )}
    >
      <div
        ref={imageWrapper}
        className="absolute inset-0"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={cn(
            "object-cover",
            imageClassName
          )}
        />
      </div>
    </div>
  );
}