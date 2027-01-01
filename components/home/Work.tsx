import { getLocale, getTranslations } from "next-intl/server";
import { EvidenceGate } from "@/components/projects/EvidenceGate";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { Stop } from "@/components/ui/Stop";
import { caseStudies } from "@/data/projects";
import { Link } from "@/i18n/navigation";
import { WorkSlider } from "./WorkSlider";

export async function Work() {
  const [t, filters, locale] = await Promise.all([getTranslations("home"), getTranslations("projects.filters"), getLocale()]);
  const slides = caseStudies.map((p) => ({
    slug: p.slug,
    title: p.title,
    clip: p.clip,
    tagline: p.tagline[locale],
    role: p.role[locale],
    type: p.categories.map((c) => filters(c)).join(locale === "ar" ? "، " : ", "),
  }));

  return (
    <>
      <Section id="work" floor="white" labelledBy="work-title">
        <div className="mx-auto max-w-site px-gutter py-room">
          <h2 id="work-title" className="text-center text-room">
            <Stop>{t("work.title")}</Stop>
          </h2>
          <WorkSlider slides={slides} />
          <p className="mt-10 text-center">
            <ButtonLink href="/projects" variant="outline">
              {t("work.all")}
            </ButtonLink>
          </p>
        </div>
      </Section>

      <Section floor="ink" labelledBy="faqih-title">
        <div className="mx-auto max-w-site px-gutter py-room">
          <h2 id="faqih-title" className="mx-auto max-w-[14ch] text-center text-room">
            {t("faqih.title")}
            <span className="text-red">.</span>
          </h2>
          <p className="mx-auto mt-7 max-w-[38rem] text-center text-lead text-soft">{t("faqih.body")}</p>
          <div className="mx-auto mt-14 max-w-[68rem]">
            <EvidenceGate />
          </div>
          <p className="mt-10 text-center">
            <Link href="/projects/faqih" className="link inline-block py-2 font-medium">
              {t("faqih.read")}
              <span className="sr-only">: Faqih</span>
            </Link>
          </p>
        </div>
      </Section>
    </>
  );
}
