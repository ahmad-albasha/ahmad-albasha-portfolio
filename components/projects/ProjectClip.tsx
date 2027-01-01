"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * A short silent recording of the project. The first frame is an ordinary image; the video is only
 * fetched once it is on screen, never starts by itself when reduced motion is preferred, and can be paused.
 */
export function ProjectClip({ name, title, priority, sizes, className }: { name: string; title: string; priority?: boolean; sizes: string; className?: string }) {
  const t = useTranslations("clip");
  const video = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    stopped.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // A refused autoplay leaves the first frame in place, with the play button.
        if (entry.isIntersecting && !stopped.current) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const el = video.current;
    if (!el) return;
    stopped.current = !el.paused;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  return (
    <div className={cn("relative aspect-[16/10] overflow-hidden bg-ink", className)}>
      <Image src={`/clips/${name}.webp`} alt={t("alt", { title })} fill priority={priority} sizes={sizes} draggable={false} className="object-cover" />
      <video
        ref={video}
        src={`/clips/${name}.mp4`}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        tabIndex={-1}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 size-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        onPointerDown={(e) => e.stopPropagation()}
        aria-label={`${t(playing ? "pause" : "play")}: ${title}`}
        className="absolute end-3 bottom-3 grid size-11 place-items-center rounded-full bg-ink text-white transition-colors duration-200 hover:bg-red"
      >
        <svg aria-hidden viewBox="0 0 12 12" className="size-3.5" fill="currentColor">
          <path d={playing ? "M2 1h3v10H2zM7 1h3v10H7z" : "M2.500 1 11 6l-8.500 5z"} />
        </svg>
      </button>
    </div>
  );
}
