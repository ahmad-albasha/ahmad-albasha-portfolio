import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/Button";
import { Stop } from "@/components/ui/Stop";
import { site } from "@/data/site";

/** The headline stands over a window onto the hall; scrolling opens the window to the full screen. */
export async function Opening() {
  const [t, locale] = await Promise.all([getTranslations("home"), getLocale()]);

  return (
    <section aria-labelledby="home-title" data-tone="light" className="opening floor-film">
      <div className="opening-stage">
        <div className="opening-words flex flex-col items-center px-5 pt-24 pb-10 text-center md:px-gutter lg:pt-[7svh]">
          <h1
            id="home-title"
            className="max-w-[17ch] text-[clamp(2.375rem,1.3rem+5vw,4.5rem)] leading-[1] tracking-[-0.025em] lg:text-[clamp(2.75rem,min(5.4vw,8svh),6rem)] rtl:max-w-[14em] rtl:text-[clamp(2.125rem,1.1rem+4.6vw,4rem)] rtl:leading-[1.35] rtl:tracking-normal rtl:lg:text-[clamp(2.5rem,min(4.8vw,8svh),5.5rem)]"
          >
            <Stop>{t("title")}</Stop>
          </h1>
          <p className="mt-5 max-w-[42rem] text-lead">
            {t.rich("intro", { name: site.name[locale], b: (name) => <strong className="font-semibold">{name}</strong> })}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <ButtonLink href="#work">{t("seeWork")}</ButtonLink>
            <ButtonLink href="/book" variant="outline">
              {t("contact")}
            </ButtonLink>
          </div>
        </div>
        <figure className="opening-photo">
          <Image src="/gallery/activity-23.jpg" alt={t("lead.photoStage")} fill priority sizes="100vw" className="object-cover object-[12%_50%]" />
          <span aria-hidden className="opening-caption absolute inset-x-0 top-0 h-3/5 bg-linear-to-b from-ink/75 to-transparent" />
          <figcaption className="opening-caption absolute start-4 top-20 bg-red px-3 py-1.5 text-note text-white xl:start-gutter xl:top-10">{t("caption")}</figcaption>
        </figure>
      </div>
      <span aria-hidden data-tone="dark" className="opening-tone" />
    </section>
  );
}
