import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface DrawnStorey {
  name: string;
  note: string;
  active?: boolean;
}

/** The layers of a system, stacked: what the user sees on top, what everything rests on at the bottom. */
export function SectionDrawing({ storeys, caption, className }: { storeys: DrawnStorey[]; caption: ReactNode; className?: string }) {
  return (
    <figure className={className}>
      <ol className="border-t-2 border-text">
        {storeys.map(({ name, note, active }) => (
          <li
            key={name}
            className={cn(
              "grid gap-x-6 gap-y-1 border-b border-line py-4 transition-colors duration-300 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] last:border-b-4 last:border-red sm:py-6",
              active && "bg-ink text-white",
            )}
          >
            <span className="font-display text-title font-semibold">{name}</span>
            <span className={cn("text-base", !active && "text-soft")}>{note}</span>
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 text-note text-soft">{caption}</figcaption>
    </figure>
  );
}
