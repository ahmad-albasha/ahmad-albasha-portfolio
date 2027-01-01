"use client";

import { cn } from "@/lib/cn";

/** One-of-many filter. Announces the result count when it changes. */
export function FilterBar<T extends string>({
  label,
  options,
  value,
  onChange,
  status,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  status: string;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
      <div role="group" aria-label={label} className="-mx-3 flex flex-wrap">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            aria-pressed={value === o.value}
            onClick={() => onChange(o.value)}
            className={cn("link min-h-12 px-3 text-lg", value === o.value ? "font-medium decoration-red decoration-4" : "text-soft no-underline hover:underline")}
          >
            {o.label}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="text-note text-soft">
        {status}
      </p>
    </div>
  );
}
