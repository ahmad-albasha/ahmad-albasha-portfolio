import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Section } from "@/components/ui/Section";
import { Closing } from "@/components/ui/Closing";
import { PageTop } from "@/components/ui/PageTop";
import { processSteps } from "@/data/process";
import { getCaseStudy } from "@/data/projects";
import { services } from "@/data/services";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/services">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, path: "/services", title: t("servicesTitle"), description: t("servicesDescription") });
}

export default async function ServicesPage({ params }: PageProps<"/[locale]/services">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations("services");

  return (
    <>
      <PageTop floor="ink" title={t("title")} intro={t("intro")} />

      <div data-tone="light" className="floor-white">
        <ul className="mx-auto max-w-site px-gutter pt-6 pb-room">
          {services.map((s) => {
            const project = getCaseStudy(s.project)!;
            return (
              <li key={s.id} id={s.id} className="grid gap-x-16 gap-y-10 border-b border-line py-14 last:border-0 lg:grid-cols-[1fr_1.1fr] lg:py-24">
                <div>
                  <h2 className="text-statement">{s.title[locale]}</h2>
                  <p className="mt-5 max-w-[36rem] text-lead">{s.description[locale]}</p>
                  <h3 className="mt-8 font-sans text-note font-normal text-soft">{t("deliverables")}</h3>
                  <ul className="mt-2 flex list-disc flex-col gap-1.5 ps-5 marker:text-red">
                    {s.deliverables[locale].map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <Link href={`/projects/${project.slug}`} className="group block">
                    {project.clip ? (
                      <Image src={`/clips/${project.clip}.webp`} alt="" width={1280} height={800} sizes="(min-width: 64rem) 40vw, 100vw" className="aspect-[16/10] w-full object-cover" />
                    ) : (
                      <span className="grid aspect-[16/10] place-items-center bg-ink p-[8%] text-center font-display text-title font-bold text-white">{project.tagline[locale]}</span>
                    )}
                    <span className="mt-3 block">
                      <span className="text-soft">{t("example")} </span>
                      <bdi className="link font-medium">{project.title}</bdi>
                    </span>
                  </Link>
                  <dl className="mt-7 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                    <div>
                      <dt className="text-note text-soft">{t("idealFor")}</dt>
                      <dd className="mt-1">{s.idealFor[locale]}</dd>
                    </div>
                    <div>
                      <dt className="text-note text-soft">{t("timeline")}</dt>
                      <dd className="mt-1">{s.timeline[locale]}</dd>
                    </div>
                  </dl>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <Section floor="film" labelledBy="process-title">
        <div className="mx-auto max-w-site px-gutter py-room">
          <h2 id="process-title" className="text-statement">
            {t("processTitle")}
          </h2>
          <p className="mt-3 text-soft">{t("processIntro")}</p>
          <ol className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <li key={step.title.en} className="border-t-4 border-red pt-5">
                <p className="text-soft">{i + 1}</p>
                <h3 className="mt-1 text-statement">{step.title[locale]}</h3>
                <p className="mt-4">{step.description[locale]}</p>
                <p className="mt-4 text-note text-soft">{step.duration[locale]}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Closing />
    </>
  );
}
