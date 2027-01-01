"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { cn } from "@/lib/cn";

interface Screen {
  src: string;
  alt: string;
  caption: string;
}

/** A walk through a product's screens: one large picture, and the list of what each screen shows. */
export function ScreenWalk({ screens }: { screens: Screen[] }) {
  const t = useTranslations("projectDetail");
  const [current, setCurrent] = useState(0);
  const screen = screens[current];

  return (
    <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[2.2fr_1fr]">
      <div>
        <a href={screen.src} target="_blank" rel="noopener noreferrer" aria-label={`${t("fullSize")}: ${screen.alt}`} className="block">
          <Image key={screen.src} src={screen.src} alt={screen.alt} width={1600} height={1000} sizes="(min-width: 64rem) 66vw, 100vw" className="page-in aspect-[16/10] w-full bg-ink object-contain" />
        </a>
        <p className="mt-3 text-note">
          <a href={screen.src} target="_blank" rel="noopener noreferrer" className="link py-1">
            {t("fullSize")}
          </a>
        </p>
      </div>
      <ul className="flex flex-col">
        {screens.map((s, i) => (
          <li key={s.src} className={cn("border-s-4 transition-colors", i === current ? "border-red" : "border-line")}>
            <button type="button" aria-pressed={i === current} onClick={() => setCurrent(i)} className={cn("w-full px-4 py-3 text-start", i !== current && "text-soft hover:text-text")}>
              {s.caption}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
