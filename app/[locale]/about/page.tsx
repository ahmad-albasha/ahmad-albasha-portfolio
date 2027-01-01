import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Certificates } from "@/components/about/Certificates";
import { Section } from "@/components/ui/Section";
import { Stop } from "@/components/ui/Stop";
import { Closing } from "@/components/ui/Closing";
import { site } from "@/data/site";
import { degrees, skills } from "@/data/timeline";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, path: "/about", title: t("aboutTitle"), description: t("aboutDescription") });
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations("about");

  return (
    <>
      <Section as="header" floor="white">
        <div className="mx-auto grid max-w-site lg:grid-cols-[1.35fr_1fr]">
          <div className="flex flex-col justify-between gap-12 px-gutter pt-20 pb-14 md:pt-28 md:pb-20">
            <h1 className="max-w-[12ch] text-room"><Stop>{t("title")}</Stop></h1>
            <p className="max-w-[40rem] text-lead">{t("lead")}</p>
          </div>
          <Image src={site.portrait} alt={t("portraitAlt")} width={1067} height={1600} priority sizes="(min-width: 64rem) 42vw, 100vw" className="h-full max-h-[52rem] w-full object-cover object-[50%_30%] max-lg:aspect-[4/5]" />
        </div>
      </Section>

      <Section floor="film" labelledBy="today-title">
        <div className="mx-auto grid max-w-site gap-x-16 gap-y-8 px-gutter py-room lg:grid-cols-[1fr_1.9fr]">
          <h2 id="today-title" className="text-statement">
            {t("todayTitle")}
          </h2>
          <div className="grid gap-x-12 gap-y-6 md:grid-cols-2">
            <p className="font-display text-passage leading-snug font-medium md:col-span-2 rtl:leading-relaxed">{t("today2")}</p>
            <p className="md:col-span-2">{t("today1")}</p>
          </div>
        </div>
      </Section>

      <Section floor="ink" labelledBy="outside-title">
        <div className="mx-auto grid max-w-site items-center gap-x-16 gap-y-10 px-gutter py-room lg:grid-cols-[1fr_1.2fr]">
          <Image src="/gallery/activity-46.jpg" alt={t("speakingAlt")} width={1066} height={1600} sizes="(min-width: 64rem) 34vw, 100vw" className="aspect-[4/5] w-full object-cover object-[50%_30%]" />
          <div>
            <h2 id="outside-title" className="text-title text-accent">
              {t("outsideTitle")}
            </h2>
            <p className="mt-5 max-w-[24ch] font-display text-statement font-bold rtl:max-w-[20em]">{t("today3")}</p>
          </div>
        </div>
      </Section>

      <Section floor="white" labelledBy="degrees-title">
        <div className="mx-auto max-w-site px-gutter py-room">
          <h2 id="degrees-title" className="text-statement">
            {t("degreesTitle")}
          </h2>
          <ol className="mt-10 grid gap-x-10 gap-y-10 md:grid-cols-3">
            {degrees.map((d) => (
              <li key={d.year} className="border-t-2 border-text pt-5">
                <p className="text-soft">{d.year}</p>
                <h3 className="mt-1 text-title">{d.field[locale]}</h3>
                <p className="mt-2 text-soft">{d.place[locale]}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section floor="film" labelledBy="skills-title">
        <div className="mx-auto max-w-site px-gutter py-room">
          <h2 id="skills-title" className="text-statement">
            {t("skillsTitle")}
          </h2>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-9 sm:gap-x-10 lg:grid-cols-4">
            {(Object.keys(skills) as (keyof typeof skills)[]).map((key) => (
              <div key={key}>
                <dt className="font-medium text-accent">{t(`skills.${key}`)}</dt>
                {skills[key].map((s) => (
                  <dd key={s} className="mt-1.5 text-lg">
                    <bdi>{s}</bdi>
                  </dd>
                ))}
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section floor="white" labelledBy="certificates-title" id="certifications">
        <div className="mx-auto max-w-site px-gutter py-room">
          <h2 id="certificates-title" className="text-statement">
            {t("certificationsTitle")}
          </h2>
          <p className="mt-4 max-w-[36rem] text-soft">{t("certificationsIntro")}</p>
          <Certificates />
        </div>
      </Section>

      <Closing />
    </>
  );
}
