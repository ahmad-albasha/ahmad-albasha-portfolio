"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRef, useState, type PointerEvent } from "react";
import { ProjectClip } from "@/components/projects/ProjectClip";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export interface Slide {
  slug: string;
  title: string;
  clip?: string;
  tagline: string;
  role: string;
  type: string;
}

/** One project at a time at full size, with the index of all of them underneath. */
export function WorkSlider({ slides }: { slides: Slide[] }) {
  const t = useTranslations("home.work");
  const rtl = useLocale() === "ar";
  const [i, setI] = useState(0);
  const start = useRef<number | null>(null);
  const slide = slides[i];
  const step = (by: number) => setI((v) => (v + by + slides.length) % slides.length);

  const onPointerUp = (e: PointerEvent) => {
    const moved = start.current === null ? 0 : e.clientX - start.current;
    start.current = null;
    if (Math.abs(moved) > 50) step((moved < 0) === rtl ? -1 : 1);
  };

  return (
    <div className="mt-12 lg:mt-20">
      <div className="grid gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
        <dl className="order-4 grid content-start grid-cols-2 gap-5 lg:order-2 lg:grid-cols-1">
          <div>
            <dt className="text-note text-soft">{t("role")}</dt>
            <dd className="mt-1 font-medium">{slide.role}</dd>
          </div>
          <div>
            <dt className="text-note text-soft">{t("type")}</dt>
            <dd className="mt-1 font-medium">{slide.type}</dd>
          </div>
        </dl>

        <div
          className="relative order-1 mx-auto aspect-[16/10] w-full touch-pan-y overflow-hidden bg-ink lg:col-span-3 lg:max-w-[calc(74svh*1.6)]"
          onPointerDown={(e) => {
            start.current = e.clientX;
          }}
          onPointerUp={onPointerUp}
        >
          {slide.clip ? (
            <ProjectClip key={slide.slug} name={slide.clip} title={slide.title} sizes="(min-width: 64rem) 74vw, 100vw" className="uncover-now" />
          ) : (
            // No recording yet: say what it does instead of drawing a made-up screen
            <p key={slide.slug} aria-hidden className="uncover-now grid size-full place-items-center bg-ink p-[7%] text-center font-display text-statement font-bold text-balance text-white">
              {slide.tagline}
            </p>
          )}
        </div>

        <div className="order-3 flex flex-col items-start gap-5 lg:order-4">
          <p>{slide.tagline}</p>
          <ButtonLink href={`/projects/${slide.slug}`}>
            {t("open")}
            <span className="sr-only">: {slide.title}</span>
          </ButtonLink>
        </div>

        <div className="order-2 flex flex-col items-center gap-3 lg:order-3">
        <p aria-live="polite" key={slide.slug} className="appear font-display text-room font-bold">
          <bdi>{slide.title}</bdi>
          <span className="text-red">.</span>
        </p>
        <div className="flex items-center gap-6">
          <button type="button" onClick={() => step(-1)} className="link min-h-12 px-2">
            {t("previous")}
          </button>
          <span dir="ltr" className="tabular-nums">
            {i + 1} / {slides.length}
          </span>
          <button type="button" onClick={() => step(1)} className="link min-h-12 px-2">
            {t("next")}
          </button>
        </div>
      </div>
      </div>

      <ul aria-label={t("list")} className="mt-8 grid grid-cols-2 gap-2 md:grid-cols-5">
        {slides.map((s, n) => (
          <li key={s.slug} className="last:max-md:odd:col-span-2">
            <button
              type="button"
              aria-pressed={n === i}
              onClick={() => setI(n)}
              className={cn("min-h-14 w-full border-2 px-4 text-start font-medium transition-colors duration-200", n === i ? "border-red bg-red text-white" : "border-line hover:border-text")}
            >
              <bdi>{s.title}</bdi>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
