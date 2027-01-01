"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Stop } from "@/components/ui/Stop";
import { cn } from "@/lib/cn";

const scenes = [
  { title: "judgeTitle", body: "judge", alt: "judgeAlt", src: "/gallery/activity-06.jpg", position: "object-top" },
  { title: "speechTitle", body: "speech", alt: "speechAlt", src: "/gallery/activity-38.jpg", position: "object-[50%_35%]" },
  { title: "hardwareTitle", body: "hardware", alt: "hardwareAlt", src: "/gallery/activity-63.jpg", position: "object-center" },
] as const;

/** Three scenes away from the keyboard. The chosen one fills the side of the screen. */
export function Beyond() {
  const t = useTranslations("home.lead");
  const [current, setCurrent] = useState(0);

  return (
    <section data-tone="dark" aria-labelledby="beyond-title" className="floor-ink relative overflow-hidden lg:min-h-svh">
      <div className="relative aspect-[4/5] sm:aspect-[16/10] lg:absolute lg:inset-y-0 lg:end-0 lg:aspect-auto lg:w-[46%]">
        {scenes.map((s, i) => (
          <Image
            key={s.src}
            src={s.src}
            alt={i === current ? t(s.alt) : ""}
            fill
            sizes="(min-width: 64rem) 46vw, 100vw"
            className={cn("object-cover transition-opacity duration-500", s.position, i === current ? "opacity-100" : "opacity-0")}
          />
        ))}
      </div>
      <div className="relative mx-auto flex max-w-site flex-col justify-center px-gutter py-room lg:min-h-svh">
        <div className="lg:w-[min(54%,34rem)] xl:w-[58%] xl:max-w-[34rem]">
          <h2 id="beyond-title" className="text-title text-accent">
            <Stop>{t("title")}</Stop>
          </h2>
          <ul className="mt-6">
            {scenes.map((s, i) => (
              <li key={s.title} className="border-t border-line">
                <button type="button" aria-expanded={i === current} onClick={() => setCurrent(i)} className={cn("w-full py-5 text-start transition-colors duration-300", i !== current && "text-soft hover:text-text")}>
                  <span className="block font-display text-statement font-bold">{t(s.title)}</span>
                </button>
                {i === current && <p className="appear max-w-[34rem] pb-7 text-soft">{t(s.body)}</p>}
              </li>
            ))}
          </ul>
          <ButtonLink href="/gallery" className="mt-6">
            {t("more")}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
