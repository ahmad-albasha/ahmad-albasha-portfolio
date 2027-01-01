import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Paper, white, ink or red ground. Text, lines and accents inside follow it. */
export type Floor = "film" | "white" | "ink" | "red";

interface SectionProps {
  floor: Floor;
  children: ReactNode;
  className?: string;
  id?: string;
  labelledBy?: string;
  as?: "section" | "header" | "div";
}

/** A full-width band. `data-tone` tells the fixed header which colour to take while it is over it. */
export function Section({ floor, children, className, id, labelledBy, as: Tag = "section" }: SectionProps) {
  return (
    <Tag id={id} data-tone={floor === "ink" || floor === "red" ? "dark" : "light"} aria-labelledby={labelledBy} className={cn(`floor-${floor}`, className)}>
      {children}
    </Tag>
  );
}
