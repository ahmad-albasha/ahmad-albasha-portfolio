"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { FilterBar } from "@/components/ui/FilterBar";
import { gallery, galleryCategories, type GalleryCategory, type GalleryPhoto } from "@/data/gallery";

type Filter = "all" | GalleryCategory;
const filters: Filter[] = ["all", ...galleryCategories];
const SWIPE = 50;

/** "All" deals the categories out in turn, so every column mixes honours, talks and activities. */
const interleaved = (() => {
  const queues = galleryCategories.map((c) => gallery.filter((p) => p.category === c));
  const out: GalleryPhoto[] = [];
  while (queues.some((q) => q.length)) for (const q of queues) if (q.length) out.push(q.shift()!);
  return out;
})();

/** Filterable photo wall with a full-screen viewer (native dialog: focus trap, Escape and focus return come with it). */
export function GalleryExplorer() {
  const t = useTranslations("gallery");
  const locale = useLocale();
  const viewer = useRef<HTMLDialogElement>(null);
  const swipeStart = useRef<number | null>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [index, setIndex] = useState<number | null>(null);

  const visible = filter === "all" ? interleaved : gallery.filter((p) => p.category === filter);
  const total = visible.length;
  const current = index === null ? null : visible[index];
  const describe = (p: GalleryPhoto) => p.caption?.[locale] ?? t(`alt.${p.category}`);
  const forward = locale === "ar" ? -1 : 1;

  const step = (by: number) => setIndex((i) => (i === null ? i : (i + by + total) % total));
  const open = (i: number) => {
    setIndex(i);
    viewer.current?.showModal();
  };
  // In Arabic the next photo is to the left, so arrow keys and swipes follow the reading direction.
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") step(forward);
    if (e.key === "ArrowLeft") step(-forward);
  };
  const onPointerUp = (e: PointerEvent) => {
    const moved = swipeStart.current === null ? 0 : e.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(moved) > SWIPE) step(moved < 0 ? forward : -forward);
  };

  return (
    <>
      <FilterBar
        label={t("filterLabel")}
        options={filters.map((f) => ({ value: f, label: t(`filters.${f}`) }))}
        value={filter}
        onChange={(f) => {
          setFilter(f);
          setIndex(null);
        }}
        status={String(total)}
      />

      <ul key={filter} className="page-in mt-10 columns-2 gap-3 md:gap-6 lg:columns-3">
        {visible.map((photo, i) => (
          <li key={photo.src} className="mb-3 break-inside-avoid md:mb-6">
            <button type="button" onClick={() => open(i)} aria-label={t("open", { n: i + 1, total, alt: describe(photo) })} className="group relative block w-full text-start">
              <span className="block overflow-hidden">
                <Image
                  src={photo.src}
                  alt=""
                  width={photo.width}
                  height={photo.height}
                  sizes="(min-width: 64rem) 30vw, 48vw"
                  priority={i < 2}
                  className="h-auto w-full transition-transform duration-700 ease-out-soft group-hover:scale-[1.03]"
                />
              </span>
              {photo.caption && <span className="block bg-white pt-2 pb-4 text-note text-soft">{photo.caption[locale]}</span>}
            </button>
          </li>
        ))}
      </ul>

      <dialog ref={viewer} aria-label={t("viewer")} onKeyDown={onKeyDown} onClose={() => setIndex(null)} className="floor-ink m-0 h-dvh max-h-none w-full max-w-none flex-col open:flex">
        {current && index !== null && (
          <>
            <div className="flex items-center justify-between gap-4 px-gutter py-2">
              <p>{t("counter", { n: index + 1, total })}</p>
              <button type="button" onClick={() => viewer.current?.close()} className="link min-h-12 px-2 font-medium">
                {t("close")}
              </button>
            </div>
            <div
              className="relative min-h-0 grow touch-pan-y"
              onPointerDown={(e) => {
                swipeStart.current = e.clientX;
              }}
              onPointerUp={onPointerUp}
            >
              <Image key={current.src} src={current.src} alt={describe(current)} fill sizes="100vw" draggable={false} className="page-in object-contain" />
            </div>
            <div className="flex items-center justify-between gap-6 px-gutter py-3">
              <button type="button" onClick={() => step(-1)} className="link min-h-12 shrink-0 px-2">
                {t("previous")}
              </button>
              <p aria-live="polite" className="hidden text-center text-soft sm:block">
                {describe(current)}
              </p>
              <button type="button" onClick={() => step(1)} className="link min-h-12 shrink-0 px-2">
                {t("next")}
              </button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
