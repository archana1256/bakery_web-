import type {
  ReactNode,
} from "react";

import {
  cn,
} from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;

  className?: string;

  fluid?: boolean;
}

export default function Container({
  children,
  className,
  fluid = false,
}: ContainerProps) {
  return (
    <div
      className={cn(
        "page-container",
        fluid && "max-w-none",
        className
      )}
    >
      {children}
    </div>
  );
}