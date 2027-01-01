import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Stop } from "@/components/ui/Stop";
import { timeline } from "@/data/timeline";

const photos: Record<string, { src: string; w: number; h: number; className: string }> = {
  "2022": { src: "/gallery/activity-68.jpg", w: 1125, h: 633, className: "aspect-[16/10] w-full max-w-xl lg:h-[52svh] lg:w-auto" },
  "2024": { src: "/gallery/activity-42.jpg", w: 1200, h: 1600, className: "aspect-[4/5] w-full max-w-md object-[50%_40%] lg:h-[62svh] lg:w-auto" },
  "2025": { src: "/gallery/activity-06.jpg", w: 1200, h: 1600, className: "aspect-[4/5] w-full max-w-md object-top lg:h-[62svh] lg:w-auto" },
};

/** The years laid end to end. On wide screens scrolling carries them sideways; on small ones they stack. */
export async function Years() {
  const [t, locale] = await Promise.all([getTranslations("home.years"), getLocale()]);

  return (
    <section aria-label={t("title")} data-tone="light" className="years floor-film">
      <div className="years-stage">
        <h2 className="px-gutter pt-room text-room lg:hidden">
          <Stop>{t("title")}</Stop>
        </h2>
        <div className="years-scroller pt-10 pb-room lg:py-0">
          <div className="years-track gap-14 px-gutter max-lg:flex-col lg:items-center lg:gap-28 lg:px-gutter">
            <div className="w-[min(48vw,46rem)] shrink-0 max-lg:hidden">
              <h2 className="text-room">
                <Stop>{t("title")}</Stop>
              </h2>
              <p className="mt-6 text-lead text-soft">{t("lead")}</p>
            </div>
            <ol className="contents">
              {[...timeline].reverse().map(({ year, events }) => {
                const photo = photos[year];
                return (
                  <li key={year} className="flex shrink-0 snap-center flex-col-reverse gap-6 lg:flex-row lg:items-end lg:gap-10">
                    {photo && <Image src={photo.src} alt="" width={photo.w} height={photo.h} sizes="(min-width: 64rem) 45vw, 100vw" className={`object-cover ${photo.className}`} />}
                    <div className="lg:w-96">
                      <p className="font-display text-[clamp(4.5rem,3rem+7vw,10rem)] leading-none font-bold tracking-[-0.04em]">{year}</p>
                      <ul className="mt-4 flex flex-col gap-2.5">
                        {events.map((e) => (
                          <li key={e.en}>{e[locale]}</li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
